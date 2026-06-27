// ── Static config ─────────────────────────────────────────────────────────────

export const EXAM_TYPES = [
  'JEE Main', 'JEE Advanced', 'NEET', 'UPSC CSE', 'CAT', 'GATE', 'CLAT', 'Other',
];

/** Maps emotion names → hex colors. Used for chips and chart segments. */
export const EMOTION_COLORS = {
  anxiety:     '#F87171',
  frustration: '#FB923C',
  sadness:     '#60A5FA',
  calm:        '#34D399',
  hope:        '#A78BFA',
  confidence:  '#2DD4BF',
  exhaustion:  '#8B949E',
  overwhelm:   '#F472B6',
};

// ── Dummy data (UI-only phase) ────────────────────────────────────────────────

export const DUMMY_USER = {
  name: 'Arjun',
  examType: 'JEE Advanced',
  daysUntil: 48,
};

/** Pre-filled sample journal text so the UI looks populated on load. */
export const DUMMY_JOURNAL_TEXT =
  `Today's physics mock went really badly. I blanked out on the optics section completely — couldn't recall derivations I've practised a hundred times. My friend scored 40 marks higher and I can't stop comparing myself. I feel like no matter how hard I study, I'm never going to be ready in time. Maybe I'm just not cut out for this.`;

/** What Gemini will eventually return. Hardcoded for UI phase. */
export const DUMMY_ANALYSIS = {
  emotions: [
    { name: 'anxiety',     intensity: 8 },
    { name: 'frustration', intensity: 6 },
    { name: 'exhaustion',  intensity: 5 },
  ],
  stressLevel: 8,
  triggers: ['exam performance', 'peer comparison', 'time pressure'],
  toneSummary:
    "You're carrying significant pressure around performance expectations and self-worth — compounded by the weight of comparison with peers.",
  recommendations: [
    'Take a 10-minute walk right now — physical movement chemically resets anxiety loops in the brain.',
    'Open your notes and find one optics concept you genuinely nailed this week. Evidence beats anxiety every time.',
    'Before sleeping, write exactly 3 things that went right today — however small. Make this non-negotiable.',
  ],
  encouragement:
    'Every JEE topper has a story exactly like today. The mock is data, not a verdict.',
};

// ── Chart data ────────────────────────────────────────────────────────────────

export const DUMMY_STRESS_TREND = [
  { date: 'Jun 18', stress: 6 },
  { date: 'Jun 19', stress: 7 },
  { date: 'Jun 20', stress: 5 },
  { date: 'Jun 21', stress: 8 },
  { date: 'Jun 22', stress: 6 },
  { date: 'Jun 23', stress: 4 },
  { date: 'Jun 24', stress: 9 },
  { date: 'Jun 25', stress: 7 },
  { date: 'Jun 26', stress: 5 },
  { date: 'Jun 27', stress: 8 },
];

export const DUMMY_EMOTION_DIST = [
  { name: 'Anxiety',     value: 9, color: '#F87171' },
  { name: 'Frustration', value: 7, color: '#FB923C' },
  { name: 'Exhaustion',  value: 6, color: '#8B949E' },
  { name: 'Calm',        value: 4, color: '#34D399' },
  { name: 'Hope',        value: 3, color: '#A78BFA' },
];

export const DUMMY_TRIGGERS = [
  { trigger: 'Exam performance', count: 8 },
  { trigger: 'Peer comparison',  count: 6 },
  { trigger: 'Time pressure',    count: 5 },
  { trigger: 'Sleep deprivation',count: 3 },
];

export const DUMMY_STATS = {
  entryCount:  14,
  avgStress:   6.8,
  topEmotion: 'Anxiety',
  streakDays:  7,
};

export const DUMMY_PATTERN_SUMMARY = `Over the past 14 days, anxiety has been your dominant emotional state — spiking sharply after every mock test and recovering slowly over the following day. There's a clear pattern in your stress peaks that maps almost perfectly onto your weekly test schedule. This isn't random; it's your nervous system responding predictably to high-stakes evaluation. That predictability is actually useful information.

The most persistent trigger is performance expectation, closely followed by peer comparison. Your entries reveal a recurring thought pattern: measuring your current progress against where you imagine others are. This comparison costs you roughly 2–3 hours of productive study time daily — time spent ruminating instead of reviewing. The root isn't lack of ability; it's an anchoring bias where you're measuring against an idealised peer, not actual evidence.

Your trajectory is cautiously improving. Average stress has dropped from 7.4 to 6.8 over the past week — a meaningful shift given the pressure you're operating under. The single highest-leverage action right now: schedule a 15-minute "evidence review" each Sunday where you document only what you've genuinely mastered that week. Your brain systematically underweights your wins. External evidence corrects that bias and compounds into confidence.`;
