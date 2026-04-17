'use client';
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

interface Props {
  data: { name: string; spend: number; revenue: number }[];
  height?: number;
}

export default function BarChartWidget({ data, height = 300 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.5} />
        <XAxis 
          dataKey="name" 
          tick={{ fontSize: 11, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false} 
          dy={10}
        />
        <YAxis 
          tickFormatter={(value) => `$${value / 1000}k`}
          tick={{ fontSize: 11, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false}
          dx={-10}
        />
        <Tooltip
          contentStyle={{ background: '#1e1e2d', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#9ca3af', marginBottom: 4 }}
          itemStyle={{ color: '#e5e7eb', paddingBottom: 4 }}
          formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
          cursor={{ fill: '#374151', opacity: 0.2 }}
        />
        <Bar 
          dataKey="revenue" 
          name="Revenue" 
          fill="#3b82f6" 
          radius={[4, 4, 0, 0]} 
          barSize={20}
        />
        <Bar 
          dataKey="spend" 
          name="Spend" 
          fill="#f59e0b" 
          radius={[4, 4, 0, 0]} 
          barSize={20}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
