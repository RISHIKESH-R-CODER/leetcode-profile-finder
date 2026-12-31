import { Award } from "lucide-react";
import { Card } from "./StatCard";

export default function BadgeList({ badges }: { badges: { name: string; icon: string | null }[] }) {
  if (!badges.length) {
    return (
      <Card>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-2">Badges</p>
        <p className="text-sm text-slate-400">Not available</p>
      </Card>
    );
  }
  return (
    <Card>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400 mb-3">Badges</p>
      <div className="flex flex-wrap gap-2">
        {badges.map((b) => (
          <span
            key={b.name}
            className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300"
          >
            <Award size={12} />
            {b.name}
          </span>
        ))}
      </div>
    </Card>
  );
}
