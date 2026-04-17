'use client';
import { ResponsiveContainer, LineChart, Line, Tooltip, XAxis } from 'recharts';

interface Props {
  data: { name: string; thisMonth: number; lastMonth: number }[];
  height?: number;
}

export default function LineChartWidget({ data, height = 120 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: '#1e1e2d', border: '1px solid #374151', borderRadius: 6, fontSize: 12 }}
          labelStyle={{ color: '#9ca3af' }}
          itemStyle={{ color: '#e5e7eb' }}
        />
        <Line type="monotone" dataKey="thisMonth" stroke="#3b82f6" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="lastMonth" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="4 2" />
      </LineChart>
    </ResponsiveContainer>
  );
}
