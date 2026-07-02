import { TIME_RANGE_LABELS, type TimeRange } from "../api/spotify";

interface Props {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
}

export default function TimeRangeTabs({ value, onChange }: Props) {
  return (
    <div className="flex w-full gap-1 rounded-full bg-zinc-900 p-1 sm:w-auto">
      {(Object.keys(TIME_RANGE_LABELS) as TimeRange[]).map((range) => (
        <button
          key={range}
          onClick={() => onChange(range)}
          className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors sm:flex-none sm:px-4 sm:text-sm ${
            value === range
              ? "bg-spotify text-black"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {TIME_RANGE_LABELS[range]}
        </button>
      ))}
    </div>
  );
}
