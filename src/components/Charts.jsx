/**
 * Charts.jsx — Three named Recharts components, lazy-loaded by InsightsView.
 * All three are exported as named exports and bundled in the same "recharts" chunk.
 */
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  BarChart, Bar,
} from 'recharts';

// ── Shared style tokens ───────────────────────────────────────────────────────

const TICK  = { fill: '#8B949E', fontSize: 11 };
const GRID  = { stroke: '#30363D', strokeDasharray: '4 4' };
const TT    = {
  contentStyle: {
    backgroundColor: '#21262D',
    border: '1px solid #30363D',
    borderRadius: '10px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    padding: '10px 14px',
  },
  labelStyle:   { color: '#8B949E', fontSize: '11px', marginBottom: '4px' },
  itemStyle:    { color: '#E6EDF3', fontSize: '13px', fontWeight: 500 },
  cursor:       { stroke: '#2DD4BF', strokeWidth: 1, strokeDasharray: '4 4' },
};

// ── Stress Trend (Area chart) ─────────────────────────────────────────────────

export function StressTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -28, bottom: 0 }}>
        <defs>
          <linearGradient id="stressGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#2DD4BF" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity={0}   />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID} vertical={false} />
        <XAxis
          dataKey="date"
          tick={TICK}
          axisLine={false}
          tickLine={false}
          interval={1}
        />
        <YAxis
          domain={[0, 10]}
          ticks={[0, 2, 4, 6, 8, 10]}
          tick={TICK}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip {...TT} />
        <Area
          type="monotone"
          dataKey="stress"
          stroke="#2DD4BF"
          strokeWidth={2}
          fill="url(#stressGrad)"
          dot={{ fill: '#2DD4BF', strokeWidth: 0, r: 3 }}
          activeDot={{ r: 5, fill: '#2DD4BF', strokeWidth: 2, stroke: '#0D1117' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ── Emotion Distribution (Donut chart) ────────────────────────────────────────

export function EmotionDonutChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius={52}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          {...TT}
          formatter={(value, name) => [`${value} entries`, name]}
        />
        <Legend
          iconType="circle"
          iconSize={7}
          wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
          formatter={(value) => (
            <span style={{ color: '#8B949E' }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ── Top Triggers (Horizontal Bar chart) ──────────────────────────────────────

export function TopTriggersChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={190}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 12, left: 0, bottom: 0 }}
      >
        <CartesianGrid {...GRID} horizontal={false} />
        <XAxis
          type="number"
          tick={TICK}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="trigger"
          width={128}
          tick={{ ...TICK, fill: '#E6EDF3' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          {...TT}
          formatter={(value) => [`${value} occurrences`, 'Frequency']}
        />
        <Bar dataKey="count" fill="#2DD4BF" radius={[0, 6, 6, 0]} maxBarSize={14} />
      </BarChart>
    </ResponsiveContainer>
  );
}
