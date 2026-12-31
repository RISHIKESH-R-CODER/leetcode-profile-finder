import { Code2, Activity, Search } from "lucide-react";
import SearchBar from "@/components/SearchBar";

export default function Hero({ onSearch, loading, error }: {
  onSearch: (username: string) => void;
  loading: boolean;
  error: string | null;
}) {
  return (
    <section className="flex flex-col items-center text-center gap-5 py-14 sm:py-20 px-4">
      <div className="flex items-center gap-3 rounded-full border border-slate-200/15 bg-slate-800/50 px-4 py-1.5 text-xs font-medium text-slate-300">
        <Code2 size={14} className="text-orange-500" />
        LeetCode Profile Finder
      </div>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-50">
        Explore LeetCode profiles
        <br />
        <span className="text-orange-500">and coding statistics.</span>
      </h1>
      <p className="max-w-lg text-base text-slate-400">
        Look up any public LeetCode profile to see problem counts, rankings, badges and contest results — all on one page.
      </p>
      <SearchBar onSearch={onSearch} loading={loading} error={error} />
      <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-8 text-center">
        {[
          { icon: <Code2 size={16} />, label: "Live data" },
          { icon: <Activity size={16} />, label: "Real stats" },
          { icon: <Search size={16} />, label: "Fast lookup" },
        ].map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="text-orange-500">{f.icon}</span>
            <span className="text-xs font-medium">{f.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
