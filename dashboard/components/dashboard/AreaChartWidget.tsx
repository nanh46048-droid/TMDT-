'use client';
import { ResponsiveContainer, AreaChart, Area, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

interface Props {
  data: { month: string; revenue: number; expenses: number }[];
  height?: number;
}

export default function AreaChartWidget({ data, height = 300 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.5} />
        <XAxis 
          dataKey="month" 
          tick={{ fontSize: 12, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false} 
          dy={10}
        />
        <YAxis 
          tickFormatter={(value) => `$${value / 1000}k`}
          tick={{ fontSize: 12, fill: '#9ca3af' }} 
          axisLine={false} 
          tickLine={false}
          dx={-10}
        />
        <Tooltip
          contentStyle={{ background: '#1e1e2d', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: '#9ca3af', marginBottom: 4 }}
          itemStyle={{ color: '#e5e7eb', paddingBottom: 4 }}
          formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
        />
        <Area 
          type="monotone" 
          dataKey="revenue" 
          name="Revenue"
          stroke="#10b981" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorRevenue)" 
        />
        <Area 
          type="monotone" 
          dataKey="expenses" 
          name="Expenses"
          stroke="#ef4444" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorExpenses)" 
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
