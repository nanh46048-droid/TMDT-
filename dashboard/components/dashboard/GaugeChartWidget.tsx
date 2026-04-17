'use client';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function GaugeChartWidget({ value, max = 50 }: { value: number; max?: number }) {
  const pct = Math.min(value / max, 1);
  const data = [
    { value: pct },
    { value: 1 - pct },
  ];
  const rotateDeg = -90 + pct * 180;

  return (
    <div className="w-full relative" style={{ height: 100 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="100%"
            startAngle={180} endAngle={0}
            innerRadius="65%" outerRadius="100%"
            dataKey="value" stroke="none" paddingAngle={0}
          >
            <Cell fill="#22c55e" />
            <Cell fill="#374151" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {/* Needle */}
      <div
        className="absolute bottom-0 left-1/2 origin-bottom"
        style={{
          width: 2, height: 52,
          background: 'white',
          borderRadius: '2px 2px 0 0',
          transform: `translateX(-50%) rotate(${rotateDeg}deg)`,
          transformOrigin: 'bottom center',
        }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full"
        style={{ transform: 'translateX(-50%) translateY(50%)' }}
      />
    </div>
  );
}
