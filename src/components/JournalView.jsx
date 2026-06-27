import { useState } from 'react';
import { Sparkles, PenLine } from 'lucide-react';
import {
  DUMMY_USER,
  DUMMY_ANALYSIS,
  DUMMY_JOURNAL_TEXT,
  EMOTION_COLORS,
} from '../lib/constants.js';
import { analyzeEntry } from '../lib/gemini.js';

// ── Helpers ───────────────────────────────────────────────────────────────────

function stressClass(level) {
  if (level <= 3) return { text: 'text-stress-low',  bar: 'bg-stress-low'  };
  if (level <= 6) return { text: 'text-stress-mid',  bar: 'bg-stress-mid'  };
  return              { text: 'text-stress-high', bar: 'bg-stress-high' };
}

// ── Analysis Card ─────────────────────────────────────────────────────────────

function AnalysisCard({ analysis }) {
  const { text: stressText, bar: stressBar } = stressClass(analysis.stressLevel);
  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <div className="bg-bg-secondary border border-border rounded-2xl overflow-hidden animate-slide-up">

      {/* Card header */}
      <div className="bg-accent-dim border-b border-border px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-accent" />
          <span className="text-sm font-semibold text-accent">AI Analysis</span>
        </div>
        <span className="text-xs text-text-muted">{today}</span>
      </div>

      {/* Sections — separated by subtle dividers */}
      <div className="divide-y divide-border">

        {/* Tone summary */}
        <p className="px-5 py-4 text-sm leading-relaxed text-text-muted italic">
          &ldquo;{analysis.toneSummary}&rdquo;
        </p>

        {/* Emotions detected */}
        <div className="px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-faint mb-3">
            Emotions Detected
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis.emotions.map((e) => (
              <span
                key={e.name}
                className="px-3 py-1.5 rounded-full border text-xs font-medium capitalize"
                style={{
                  backgroundColor: `${EMOTION_COLORS[e.name] || '#8B949E'}18`,
                  borderColor:     `${EMOTION_COLORS[e.name] || '#8B949E'}45`,
                  color:            EMOTION_COLORS[e.name] || '#E6EDF3',
                }}
              >
                {e.name} &middot; {e.intensity}/10
              </span>
            ))}
          </div>
        </div>

        {/* Stress level */}
        <div className="px-5 py-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-text-faint">
              Stress Level
            </p>
            <span className={`text-2xl font-bold leading-none ${stressText}`}>
              {analysis.stressLevel}
              <span className="text-sm font-normal text-text-muted ml-0.5">/10</span>
            </span>
          </div>
          {/* Segmented bar */}
          <div className="flex gap-1">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  i < analysis.stressLevel ? stressBar : 'bg-bg-tertiary'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stress triggers */}
        <div className="px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-faint mb-3">
            Stress Triggers
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis.triggers.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full border border-border text-text-muted text-xs"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-text-faint mb-4">
            Personalized Recommendations
          </p>
          <ol className="space-y-3.5">
            {analysis.recommendations.map((rec, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full bg-accent-dim text-accent
                             text-xs font-bold flex items-center justify-center mt-0.5"
                >
                  {i + 1}
                </span>
                <span className="text-text-muted leading-relaxed">{rec}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Encouragement */}
        <div className="px-5 py-4 bg-accent-dim">
          <p className="text-sm text-accent italic leading-relaxed">
            ✦ &ldquo;{analysis.encouragement}&rdquo;
          </p>
        </div>

      </div>
    </div>
  );
}

// ── Journal View (main export) ────────────────────────────────────────────────

export default function JournalView({ entries, addEntry, user }) {
  const latestEntry = entries && entries.length > 0 ? entries[0] : null;

  const [text, setText] = useState(() => {
    // If we have saved entries, default composer to blank so they can write a new one,
    // otherwise seed it with the DUMMY_JOURNAL_TEXT for first-time visual exploration.
    const isSeedOnly = entries?.length === 1 && entries[0].id === 'seed-entry-1';
    return isSeedOnly ? DUMMY_JOURNAL_TEXT : '';
  });

  const [analysis, setAnalysis] = useState(() => {
    return latestEntry ? latestEntry.analysis : DUMMY_ANALYSIS;
  });

  const [showAnalysis, setShowAnalysis] = useState(!!latestEntry);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAnalyze() {
    if (!text.trim() || loading) return;
    setShowAnalysis(false);
    setLoading(true);
    setError(null);

    try {
      const result = await analyzeEntry(text, user);
      setAnalysis(result);
      setShowAnalysis(true);
      addEntry(text, result);
      // Clear composer after successful analysis so they can write their next entry
      setText('');
    } catch (err) {
      console.error(err);
      setError(err?.message || 'Failed to complete analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="max-w-app mx-auto w-full px-4 sm:px-6 py-6 space-y-5">

      {/* Greeting */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">
            Good afternoon, {user?.name || 'Student'} 👋
          </h1>
          <p className="text-sm text-text-muted mt-0.5">
            {user?.daysUntil || 48} days until {user?.examType || 'exams'}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-xs text-text-muted">Today</div>
          <div className="text-sm font-medium text-text-primary">
            {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </div>
        </div>
      </div>

      {/* Journal Composer */}
      <div className="bg-bg-secondary border border-border rounded-2xl overflow-hidden transition-colors focus-within:border-border-focus">
        {/* Label */}
        <div className="px-5 pt-4 flex items-center gap-2">
          <PenLine size={13} className="text-text-faint" />
          <span className="text-xs font-semibold uppercase tracking-widest text-text-faint">
            Today&rsquo;s Entry
          </span>
        </div>

        {/* Textarea */}
        <div className="px-5 py-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="How's your mind today? Write anything — no judgment here."
            rows={5}
            className="w-full bg-transparent text-text-primary placeholder:text-text-faint
                       text-sm leading-relaxed outline-none"
          />
        </div>

        {/* Toolbar */}
        <div className="px-5 py-3 border-t border-border flex items-center justify-between">
          <span className="text-xs text-text-muted">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </span>
          <button
            onClick={handleAnalyze}
            disabled={!text.trim() || loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-bg-primary
                       text-sm font-semibold hover:opacity-90 active:scale-95 transition-all
                       disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100"
          >
            <Sparkles size={14} />
            {loading ? 'Analyzing…' : 'Analyze with AI'}
          </button>
        </div>
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div className="bg-bg-secondary border border-border rounded-2xl p-5 space-y-3 animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-accent animate-pulse-soft" />
            <span className="text-xs text-text-muted">Gemini is reading your entry…</span>
          </div>
          {[75, 55, 88, 45, 70].map((w, i) => (
            <div
              key={i}
              className="h-2.5 rounded-full bg-bg-tertiary animate-pulse-soft"
              style={{ width: `${w}%`, animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      )}

      {/* Error state with retry option */}
      {error && !loading && (
        <div className="bg-bg-secondary border border-red-500/35 rounded-2xl p-5 space-y-3.5 animate-fade-in">
          <div className="flex items-center gap-2 text-stress-high">
            <span className="text-sm font-semibold">Analysis Failed</span>
          </div>
          <p className="text-sm text-text-muted leading-relaxed">
            {error}
          </p>
          <button
            onClick={handleAnalyze}
            className="px-4 py-2 rounded-xl bg-red-500/10 text-stress-high border border-red-500/20
                       text-sm font-semibold hover:bg-red-500/20 active:scale-95 transition-all"
          >
            Retry Analysis
          </button>
        </div>
      )}

      {/* Analysis Card */}
      {showAnalysis && !loading && analysis && !error && (
        <AnalysisCard analysis={analysis} />
      )}

    </div>
  );
}

