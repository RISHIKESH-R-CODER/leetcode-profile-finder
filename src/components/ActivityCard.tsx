import { Flame } from "lucide-react";
import { Card } from "./StatCard";

export default function ActivityCard({ streak, activeDays }: { streak: number | null; activeDays: number | null }) {
  return (
    <Card>
      <div className="flex items-center gap-2 mb-3">
        <Flame size={16} className="text-orange-500" />
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Submission Activity</p>
      </div>
      <div className="flex gap-8">
        <div>
          <p className="text-2xl font-bold text-slate-50">
            {streak !== null ? streak : "Not available"}
          </p>
          <p className="text-xs text-slate-500">Day streak</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-50">
            {activeDays !== null ? activeDays.toLocaleString() : "Not available"}
          </p>
          <p className="text-xs text-slate-500">Active days</p>
        </div>
      </div>
    </Card>
  );
}
