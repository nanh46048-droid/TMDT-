interface Props {
  label: string;
  value: number;
  total: number;
  colorClass?: string;
}

export default function ProgressBar({ label, value, total, colorClass = 'bg-blue-500' }: Props) {
  const pct = Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex justify-between mb-1.5 text-sm text-gray-300">
        <span>{label}</span>
        <span className="font-medium text-white">{value}</span>
      </div>
      <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
        <div className={`${colorClass} h-1.5 rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
