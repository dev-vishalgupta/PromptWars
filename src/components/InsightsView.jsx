import { lazy, Suspense } from 'react';
import { Sparkles } from 'lucide-react';
import {
  DUMMY_STRESS_TREND,
  DUMMY_EMOTION_DIST,
  DUMMY_TRIGGERS,
  DUMMY_STATS,
  DUMMY_PATTERN_SUMMARY,
  DUMMY_USER,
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

function StatsStrip() {
  const stressColor =
    DUMMY_STATS.avgStress > 6
      ? 'text-stress-high'
      : DUMMY_STATS.avgStress > 4
      ? 'text-stress-mid'
      : 'text-stress-low';

  const stats = [
    { value: DUMMY_STATS.entryCount, label: 'Entries', color: 'text-text-primary' },
    { value: DUMMY_STATS.avgStress,  label: 'Avg Stress', color: stressColor },
    { value: `${DUMMY_STATS.streakDays}🔥`, label: 'Day Streak', color: 'text-text-primary' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ value, label, color }) => (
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

export default function InsightsView() {
  return (
    <div className="max-w-app mx-auto w-full px-4 sm:px-6 py-6 space-y-4">

      {/* Page heading */}
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Your Insights</h1>
        <p className="text-sm text-text-muted mt-0.5">
          Patterns from {DUMMY_STATS.entryCount} entries &middot; {DUMMY_USER.examType}
        </p>
      </div>

      {/* Stats */}
      <StatsStrip />

      {/* Stress Trend */}
      <SectionCard title="Stress Trend" subtitle="Last 10 entries">
        <Suspense fallback={<ChartSkeleton height="200px" />}>
          <StressTrendChart data={DUMMY_STRESS_TREND} />
        </Suspense>
      </SectionCard>

      {/* Emotion + Triggers — side by side on sm+ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <SectionCard title="Emotional Landscape" subtitle="Distribution across entries">
          <Suspense fallback={<ChartSkeleton height="220px" />}>
            <EmotionDonutChart data={DUMMY_EMOTION_DIST} />
          </Suspense>
        </SectionCard>

        <SectionCard title="Top Triggers" subtitle="Most recurring stressors">
          <Suspense fallback={<ChartSkeleton height="190px" />}>
            <TopTriggersChart data={DUMMY_TRIGGERS} />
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
