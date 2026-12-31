import { Search, Loader2, AlertCircle } from "lucide-react";

export default function SearchBar({
  onSearch,
  loading,
  error,
}: {
  onSearch: (username: string) => void;
  loading: boolean;
  error: string | null;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        onSearch(String(data.get("username") ?? ""));
      }}
      className="w-full max-w-xl mx-auto"
    >
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            name="username"
            type="text"
            placeholder="Enter a LeetCode username, e.g. leetcode"
            autoComplete="off"
            spellCheck={false}
            className="w-full rounded-xl border border-slate-200/20 bg-slate-800/60 py-3.5 pl-11 pr-4 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-orange-500/70 focus:ring-2 focus:ring-orange-500/30"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:bg-orange-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-600/20 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : null}
          {loading ? "Searching" : "Search"}
        </button>
      </div>

      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </form>
  );
}
