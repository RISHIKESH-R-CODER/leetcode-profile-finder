const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, apikey, x-client-info",
};

const LEETCODE_GRAPHQL_URL = "https://leetcode.com/graphql";
const REQUEST_TIMEOUT_MS = 10000;

const PROFILE_QUERY = `query profileData($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    username
    profile { realName aboutMe userAvatar ranking countryName }
    badges { id displayName icon }
    submitStats { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays }
  }
  userContestRanking(username: $username) {
    rating globalRanking attendedContestsCount topPercentage
  }
}`;

const json = (status, payload) =>
  new Response(JSON.stringify(payload), {
    status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });

const countFor = (rows, difficulty) => {
  const row = (rows ?? []).find((r) => r && typeof r?.difficulty === "string" && r.difficulty.toLowerCase() === difficulty.toLowerCase());
  return typeof row?.count === "number" ? row.count : null;
};

const absoluteUrl = (url) => {
  if (typeof url !== "string" || !url) return null;
  return url.startsWith("http") ? url : "https://assets.leetcode.com" + url;
};

const isNum = (v) => typeof v === "number" && Number.isFinite(v);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
  if (req.method !== "POST") return json(405, { success: false, error: "Method not allowed." });

  let username = "";
  try {
    const payload = await req.json();
    username = typeof payload?.username === "string" ? payload.username.trim() : "";
  } catch (_err) {
    return json(400, { success: false, error: "Please enter a username to search." });
  }

  if (!username || !/^[a-zA-Z0-9_.-]{1,30}$/.test(username)) {
    return json(400, { success: false, error: "That doesn't look like a valid LeetCode username." });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(LEETCODE_GRAPHQL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query: PROFILE_QUERY, variables: { username } }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return json(502, { success: false, error: "LeetCode did not respond as expected. Please try again shortly." });
    }

    const body = await res.json();
    const mu = body?.data?.matchedUser;

    if (!mu) {
      return json(404, { success: false, error: "No LeetCode profile found for that username." });
    }

    const p = mu.profile ?? {};
    const totals = body?.data?.allQuestionsCount ?? [];
    const contest = body?.data?.userContestRanking ?? null;
    const badges = Array.isArray(mu.badges) ? mu.badges : [];

    return json(200, {
      success: true,
      profile: {
        username: mu.username ?? username,
        realName: p.realName || null,
        about: p.aboutMe || null,
        avatar: absoluteUrl(p.userAvatar),
        country: p.countryName || null,
        profileUrl: "https://leetcode.com/" + (mu.username ?? username) + "/",
        ranking: isNum(p.ranking) ? p.ranking : null,
      },
      stats: {
        easy: countFor(mu.submitStats?.acSubmissionNum, "EASY"),
        medium: countFor(mu.submitStats?.acSubmissionNum, "MEDIUM"),
        hard: countFor(mu.submitStats?.acSubmissionNum, "HARD"),
        total: countFor(mu.submitStats?.acSubmissionNum, "All"),
        totalsByDifficulty: {
          easy: countFor(totals, "EASY"),
          medium: countFor(totals, "MEDIUM"),
          hard: countFor(totals, "HARD"),
          all: countFor(totals, "All"),
        },
      },
      contest: contest
        ? {
            rating: isNum(contest.rating) ? Math.round(contest.rating * 100) / 100 : null,
            globalRanking: isNum(contest.globalRanking) ? contest.globalRanking : null,
            attendedContests: isNum(contest.attendedContestsCount) ? contest.attendedContestsCount : null,
            topPercentage: isNum(contest.topPercentage) ? contest.topPercentage : null,
          }
        : null,
      badges: badges.map((b) => ({ name: b?.displayName ?? "", icon: absoluteUrl(b?.icon) })),
      activity: {
        streak: isNum(mu.userCalendar?.streak) ? mu.userCalendar.streak : null,
        totalActiveDays: isNum(mu.userCalendar?.totalActiveDays) ? mu.userCalendar.totalActiveDays : null,
      },
    });
  } catch (_err) {
    clearTimeout(timeout);
    return json(504, { success: false, error: "Could not reach LeetCode right now. Please try again in a moment." });
  }
});
