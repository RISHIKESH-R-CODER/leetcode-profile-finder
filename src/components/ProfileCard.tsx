import { Card } from "./StatCard";

export default function ProfileCard({
  avatar,
  name,
  username,
  about,
  country,
  ranking,
  profileUrl,
}: {
  avatar: string | null;
  name: string | null;
  username: string;
  about: string | null;
  country: string | null;
  ranking: number | null;
  profileUrl: string;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="h-20 bg-gradient-to-r from-orange-600/30 via-orange-500/10 to-transparent" />
      <div className="-mt-12 px-6 pb-6">
        <div className="flex items-end gap-4">
          {avatar ? (
            <img
              src={avatar}
              alt={username + " avatar"}
              className="h-24 w-24 rounded-2xl border-4 border-slate-900 object-cover shadow-lg"
            />
          ) : (
            <div className="h-24 w-24 rounded-2xl border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-2xl font-bold text-orange-500">
              {username.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-50">{name || username}</h2>
        <p className="text-sm text-slate-400">@{username}</p>
        {country && <p className="mt-1 text-sm text-slate-300">{country}</p>}
        {ranking !== null && (
          <p className="mt-2 inline-flex rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-400">
            Global rank #{ranking.toLocaleString()}
          </p>
        )}
        {about && <p className="mt-4 text-sm leading-relaxed text-slate-300">{about}</p>}
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-medium text-orange-400 hover:text-orange-300 underline-offset-4 hover:underline"
        >
          View original profile on LeetCode
        </a>
      </div>
    </Card>
  );
}
