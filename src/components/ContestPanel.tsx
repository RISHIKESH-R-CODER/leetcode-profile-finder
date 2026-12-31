import { Trophy } from "lucide-react";
import { Card, StatCard } from "./StatCard";

export default function ContestPanel({ contest }: {
  contest: {
    rating: number | null;
    globalRanking: number | null;
    attendedContests: number | null;
    topPercentage: number | null;
  } | null;
}) {
  if (!contest) {
    return (
      <Card>
        <div className="flex items-center gap-2 mb-2">
          <Trophy size={16} className="text-orange-500" />
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Contest Results</p>
        </div>
        <p className="text-sm text-slate-400">Not available</p>
      </Card>
    );
  }
  return (
    <>
      <StatCard
        label="Contest Rating"
        value={contest.rating !== null ? contest.rating.toLocaleString() : "Not available"}
        hint={contest.topPercentage !== null ? "Top " + contest.topPercentage.toFixed(1) + "% globally" : undefined}
      />
      <StatCard
        label="Contests Attended"
        value={contest.attendedContests !== null ? String(contest.attendedContests) : "Not available"}
      />
      <StatCard
        label="Contest Rank"
        value={contest.globalRanking !== null ? "#" + contest.globalRanking.toLocaleString() : "Not available"}
      />
    </>
  );
}
