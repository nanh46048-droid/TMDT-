'use client';
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, YAxis, CartesianGrid, Cell } from 'recharts';

interface Props {
  data: { range: string; count: number }[];
  color?: string;
  height?: number;
}

export default function DemographicsChart({ data, color = '#3b82f6', height = 250 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.3} />
        <XAxis 
          dataKey="range" 
          tick={{ fontSize: 10, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false} 
          dy={10}
        />
        <YAxis 
          tick={{ fontSize: 10, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false}
          dx={-10}
        />
        <Tooltip
          contentStyle={{ background: '#1e1e2d', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#9ca3af', marginBottom: 4 }}
          itemStyle={{ color: '#e5e7eb', paddingBottom: 4 }}
          cursor={{ fill: '#374151', opacity: 0.2 }}
        />
        <Bar 
          dataKey="count" 
          name="Số lượng" 
          radius={[4, 4, 0, 0]} 
          barSize={24}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
