import { useState, useMemo } from 'react';
import { Sparkles, PenLine, BarChart3, Flame } from 'lucide-react';
import JournalView  from './components/JournalView.jsx';
import InsightsView from './components/InsightsView.jsx';
import { useStore } from './hooks/useStore.js';

// Simple streak helper: count consecutive days starting from today/yesterday
function getStreakDays(entries) {
  if (!entries || entries.length === 0) return 0;
  const dates = entries.map(e => new Date(e.createdAt).toDateString());
  const uniqueDates = [...new Set(dates)].map(d => new Date(d));
  
  let streak = 0;
  let checkDate = new Date(); // Start checking from today
  checkDate.setHours(0,0,0,0);
  
  // If no entry today, check if there's an entry yesterday
  const hasEntryToday = uniqueDates.some(d => d.getTime() === checkDate.getTime());
  if (!hasEntryToday) {
    checkDate.setDate(checkDate.getDate() - 1);
    const hasEntryYesterday = uniqueDates.some(d => d.getTime() === checkDate.getTime());
    if (!hasEntryYesterday) return 0; // Streak broken
  }
  
  while (true) {
    const hasEntry = uniqueDates.some(d => d.getTime() === checkDate.getTime());
    if (hasEntry) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1); // Go back one day
    } else {
      break;
    }
  }
  return streak;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('journal');
  const { entries, addEntry, user } = useStore();

  const streakDays = useMemo(() => getStreakDays(entries), [entries]);

  return (
    <div className="min-h-screen bg-bg-primary">

      {/* ── Sticky Header ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-border"
        style={{ backgroundColor: 'rgba(13,17,23,0.85)', backdropFilter: 'blur(20px)' }}
      >
        <div className="max-w-app mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">

          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-accent-dim border border-border flex items-center justify-center">
              <Sparkles size={14} className="text-accent" />
            </div>
            <span className="text-text-primary font-semibold text-sm hidden sm:block">
              MindMate
            </span>
          </div>

          {/* Tab Switcher — centered */}
          <div className="flex-1 flex justify-center">
            <div className="flex gap-1 p-1 bg-bg-tertiary rounded-xl">
              <TabButton
                icon={<PenLine size={13} />}
                label="Journal"
                active={activeTab === 'journal'}
                onClick={() => setActiveTab('journal')}
              />
              <TabButton
                icon={<BarChart3 size={13} />}
                label="Insights"
                active={activeTab === 'insights'}
                onClick={() => setActiveTab('insights')}
              />
            </div>
          </div>

          {/* Streak badge */}
          <div className="flex-shrink-0 flex items-center gap-1.5">
            <Flame size={15} className="text-stress-mid" />
            <span className="text-sm font-bold text-text-primary">{streakDays}</span>
            <span className="text-xs text-text-muted hidden sm:block">days</span>
          </div>

        </div>
      </header>

      {/* ── Page Content ──────────────────────────────────────────────────── */}
      <main>
        {activeTab === 'journal'   && (
          <JournalView entries={entries} addEntry={addEntry} user={user} />
        )}
        {activeTab === 'insights'  && (
          <InsightsView entries={entries} user={user} />
        )}
      </main>

    </div>
  );
}

// ── TabButton ─────────────────────────────────────────────────────────────────

function TabButton({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold
                  transition-all duration-150 ${
        active
          ? 'bg-accent text-bg-primary shadow-sm'
          : 'text-text-muted hover:text-text-primary'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

