interface Props {
  label: string;
  value: string | number;
  sub?: string;
  trend?: string;
  positive?: boolean;
}

export default function StatCard({ label, value, sub, trend, positive = true }: Props) {
  return (
    <div className="bg-[#1e1e2d] rounded-xl p-5 border border-gray-800/40">
      <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-3">{label}</p>
      <p className="text-4xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-gray-500 mt-1 mb-2">{sub}</p>}
      {trend && (
        <p className={`text-xs flex items-center gap-1 ${positive ? 'text-green-400' : 'text-red-400'}`}>
          {trend}
        </p>
      )}
    </div>
  );
}
