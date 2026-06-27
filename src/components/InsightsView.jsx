import { lazy, Suspense, useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import {
  DUMMY_STRESS_TREND,
  DUMMY_EMOTION_DIST,
  DUMMY_TRIGGERS,
  DUMMY_STATS,
  DUMMY_PATTERN_SUMMARY,
  EMOTION_COLORS,
} from '../lib/constants.js';

// ── Lazy chart imports (bundled into the "recharts" chunk) ────────────────────

const StressTrendChart = lazy(() =>
  import('./Charts.jsx').then((m) => ({ default: m.StressTrendChart }))
);
const EmotionDonutChart = lazy(() =>
  import('./Charts.jsx').then((m) => ({ default: m.EmotionDonutChart }))
);
const TopTriggersChart = lazy(() =>
  import('./Charts.jsx').then((m) => ({ default: m.TopTriggersChart }))
);

// ── Sub-components ────────────────────────────────────────────────────────────

function ChartSkeleton({ height }) {
  return (
    <div
      className="w-full rounded-xl bg-bg-tertiary animate-pulse-soft"
      style={{ height }}
    />
  );
}

function SectionCard({ title, subtitle, children }) {
  return (
    <div className="bg-bg-secondary border border-border rounded-2xl overflow-hidden">
      <div className="px-5 pt-4 pb-1">
        <h2 className="text-sm font-semibold text-text-primary">{title}</h2>
        {subtitle && (
          <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className="px-5 pb-4 pt-3">{children}</div>
    </div>
  );
}

// ── Stats strip ───────────────────────────────────────────────────────────────

function StatsStrip({ stats }) {
  const avg = parseFloat(stats.avgStress) || 0;
  const stressColor =
    avg > 6
      ? 'text-stress-high'
      : avg > 4
      ? 'text-stress-mid'
      : 'text-stress-low';

  const items = [
    { value: stats.entryCount, label: 'Entries', color: 'text-text-primary' },
    { value: stats.avgStress,  label: 'Avg Stress', color: stressColor },
    { value: `${stats.streakDays}🔥`, label: 'Day Streak', color: 'text-text-primary' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map(({ value, label, color }) => (
        <div
          key={label}
          className="bg-bg-secondary border border-border rounded-xl p-3.5 text-center"
        >
          <div className={`text-2xl font-bold ${color}`}>{value}</div>
          <div className="text-xs text-text-muted mt-1">{label}</div>
        </div>
      ))}
    </div>
  );
}

// ── Insights View (main export) ───────────────────────────────────────────────

export default function InsightsView({ entries, user }) {
  // ── Computations from live localStorage entries ─────────────────────────────

  const stats = useMemo(() => {
    if (!entries || entries.length === 0) {
      return { entryCount: 0, avgStress: '0.0', streakDays: 0, topEmotion: 'None' };
    }
    const entryCount = entries.length;
    const avgStress = (entries.reduce((sum, e) => sum + e.analysis.stressLevel, 0) / entryCount).toFixed(1);
    
    // Compute dominant emotion
    const emoCounts = {};
    entries.forEach(e => {
      e.analysis.emotions?.forEach(emo => {
        const name = emo.name.toLowerCase();
        emoCounts[name] = (emoCounts[name] || 0) + 1;
      });
    });
    let topEmotion = 'None';
    let maxCount = 0;
    Object.keys(emoCounts).forEach(name => {
      if (emoCounts[name] > maxCount) {
        maxCount = emoCounts[name];
        topEmotion = name.charAt(0).toUpperCase() + name.slice(1);
      }
    });

    // Compute streak days
    const dates = entries.map(e => new Date(e.createdAt).toDateString());
    const uniqueDates = [...new Set(dates)].map(d => new Date(d));
    let streakDays = 0;
    let checkDate = new Date();
    checkDate.setHours(0,0,0,0);
    
    const hasEntryToday = uniqueDates.some(d => d.getTime() === checkDate.getTime());
    if (!hasEntryToday) {
      checkDate.setDate(checkDate.getDate() - 1);
      const hasEntryYesterday = uniqueDates.some(d => d.getTime() === checkDate.getTime());
      if (hasEntryYesterday) {
        streakDays = 1;
        checkDate.setDate(checkDate.getDate() - 1);
      }
    } else {
      streakDays = 1;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    
    if (streakDays > 0) {
      while (true) {
        const hasEntry = uniqueDates.some(d => d.getTime() === checkDate.getTime());
        if (hasEntry) {
          streakDays++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
    }

    return { entryCount, avgStress, streakDays, topEmotion };
  }, [entries]);

  const stressTrendData = useMemo(() => {
    if (!entries || entries.length === 0) return DUMMY_STRESS_TREND;
    // AreaChart expects chronological order (oldest first)
    return [...entries]
      .reverse()
      .slice(-10)
      .map(e => ({
        date: new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        stress: e.analysis.stressLevel
      }));
  }, [entries]);

  const emotionDistData = useMemo(() => {
    if (!entries || entries.length === 0) return DUMMY_EMOTION_DIST;
    const counts = {};
    entries.forEach(e => {
      e.analysis.emotions?.forEach(emo => {
        const name = emo.name.toLowerCase();
        counts[name] = (counts[name] || 0) + 1;
      });
    });
    return Object.keys(counts).map(name => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: counts[name],
      color: EMOTION_COLORS[name] || '#8B949E'
    }));
  }, [entries]);

  const triggersData = useMemo(() => {
    if (!entries || entries.length === 0) return DUMMY_TRIGGERS;
    const counts = {};
    entries.forEach(e => {
      e.analysis.triggers?.forEach(t => {
        const clean = t.trim();
        counts[clean] = (counts[clean] || 0) + 1;
      });
    });
    return Object.keys(counts)
      .map(t => ({ trigger: t, count: counts[t] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);
  }, [entries]);

  return (
    <div className="max-w-app mx-auto w-full px-4 sm:px-6 py-6 space-y-4">

      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Your Insights</h1>
        <p className="text-sm text-text-muted mt-0.5">
          Patterns from {stats.entryCount} {stats.entryCount === 1 ? 'entry' : 'entries'} &middot; {user?.examType || 'exams'}
        </p>
      </div>

      {/* Stats */}
      <StatsStrip stats={stats} />

      {/* Stress Trend */}
      <SectionCard title="Stress Trend" subtitle="Last 10 entries">
        <Suspense fallback={<ChartSkeleton height="200px" />}>
          <StressTrendChart data={stressTrendData} />
        </Suspense>
      </SectionCard>

      {/* Emotion + Triggers — side by side on sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <SectionCard title="Emotional Landscape" subtitle="Distribution across entries">
          <Suspense fallback={<ChartSkeleton height="220px" />}>
            <EmotionDonutChart data={emotionDistData} />
          </Suspense>
        </SectionCard>

        <SectionCard title="Top Triggers" subtitle="Most recurring stressors">
          <Suspense fallback={<ChartSkeleton height="190px" />}>
            <TopTriggersChart data={triggersData} />
          </Suspense>
        </SectionCard>

      </div>

      {/* AI Pattern Summary */}
      <div className="bg-bg-secondary border border-border rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-accent-dim border-b border-border px-5 py-3.5 flex items-center gap-2">
          <Sparkles size={14} className="text-accent" />
          <span className="text-sm font-semibold text-accent">AI Pattern Analysis</span>
          <span className="ml-auto text-xs text-text-muted">Last 14 entries</span>
        </div>
        {/* Body */}
        <div className="px-5 py-5 space-y-4">
          {DUMMY_PATTERN_SUMMARY.split('\n\n').map((para, i) => (
            <p key={i} className="text-sm text-text-muted leading-relaxed">
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Bottom padding so content clears mobile nav area */}
      <div className="h-4" />

    </div>
  );
}
