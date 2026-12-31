import { useCallback, useState } from "react";
import Hero from "@/components/Hero";
import ProfileCard from "@/components/ProfileCard";
import ActivityCard from "@/components/ActivityCard";
import BadgeList from "@/components/BadgeList";
import ContestPanel from "@/components/ContestPanel";
import ThemeToggle from "@/components/ThemeToggle";
import { Card, ProgressBar, StatCard } from "@/components/StatCard";

export type LeetCodeProfile = {
  profile: {
    username: string;
    realName: string | null;
    about: string | null;
    avatar: string | null;
    country: string | null;
    profileUrl: string;
    ranking: number | null;
  };
  stats: {
    easy: number | null;
    medium: number | null;
    hard: number | null;
    total: number | null;
    totalsByDifficulty: {
      easy: number | null;
      medium: number | null;
      hard: number | null;
      all: number | null;
    };
  };
  contest: {
    rating: number | null;
    globalRanking: number | null;
    attendedContests: number | null;
    topPercentage: number | null;
  } | null;
  badges: { name: string; icon: string | null }[];
  activity: { streak: number | null; totalActiveDays: number | null };
};

export default function App() {
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<LeetCodeProfile | null>(null);

  const toggleMode = (m: "dark" | "light") => {
    setMode(m);
    document.documentElement.classList.toggle("dark", m === "dark");
  };

  const handleSearch = useCallback(async (rawUsername: string) => {
    const username = rawUsername.trim();
    if (!username || loading) return;
    setLoading(true);
    setError(null);
    try {
      const apiUrl = import.meta.env.VITE_SUPABASE_FUNCTION_URL || "https://rsddstwxairftsvegthi.supabase.co/functions/v1/leetcode-profile";
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setProfile(null);
        setError(data?.error || "Something went wrong while fetching the profile. Please try again.");
      } else {
        setProfile(data as LeetCodeProfile);
      }
    } catch (_err) {
      setProfile(null);
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const s = profile?.stats;
  const hasStats = s && (s.easy !== null || s.medium !== null || s.hard !== null);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight text-orange-500">LeetCode</span>
            <span className="text-lg font-bold tracking-tight text-slate-100">Profile Finder</span>
          </div>
          <ThemeToggle mode={mode} onToggle={toggleMode} />
        </div>
      </header>

      {!profile && (
        <Hero onSearch={handleSearch} loading={loading} error={error} />
      )}

      {profile && (
        <main className="mx-auto max-w-6xl px-4 pb-16">
          <div className="pt-6">
            <Hero onSearch={handleSearch} loading={loading} error={error} />
          </div>

          <h3 className="mt-8 text-sm font-semibold uppercase tracking-wide text-slate-400">Profile</h3>
          <div className="mt-3 grid gap-6 lg:grid-cols-3">
            <ProfileCard
              avatar={profile.profile.avatar}
              name={profile.profile.realName}
              username={profile.profile.username}
              about={profile.profile.about}
              country={profile.profile.country}
              ranking={profile.profile.ranking}
              profileUrl={profile.profile.profileUrl}
            />
            <div className="lg:col-span-2 grid gap-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Coding Statistics</h3>
              {hasStats ? (
                <Card>
                  <div className="grid gap-5">
                    <ProgressBar label="Easy" solved={s!.easy} total={s!.totalsByDifficulty.easy} />
                    <ProgressBar label="Medium" solved={s!.medium} total={s!.totalsByDifficulty.medium} />
                    <ProgressBar label="Hard" solved={s!.hard} total={s!.totalsByDifficulty.hard} />
                    <div className="flex items-baseline justify-between border-t border-slate-700/50 pt-4">
                      <span className="text-sm font-medium text-slate-300">Total Solved</span>
                      <span className="text-xl font-bold text-orange-500">
                        {s!.total !== null ? s!.total.toLocaleString() : "Not available"}
                        {s!.totalsByDifficulty.all !== null && (
                          <span className="text-sm font-normal text-slate-500"> / {s!.totalsByDifficulty.all.toLocaleString()}</span>
                        )}
                      </span>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card>
                  <p className="text-sm text-slate-400">Not available</p>
                </Card>
              )}

              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Additional Statistics</h3>
              <div className="grid gap-6 sm:grid-cols-2">
                <ContestPanel contest={profile.contest} />
                <div className="grid gap-6">
                  <ActivityCard streak={profile.activity.streak} activeDays={profile.activity.totalActiveDays} />
                  <BadgeList badges={profile.badges} />
                </div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
