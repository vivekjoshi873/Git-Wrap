import { NextRequest, NextResponse } from "next/server";
import {
  fetchUserProfile,
  fetchUserRepos,
  fetchUserEvents,
  fetchTotalCommits,
} from "@/lib/github";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 },
    );
  }

  try {
    const [profile, repos, events, totalCommits] = await Promise.all([
      fetchUserProfile(username),
      fetchUserRepos(username),
      fetchUserEvents(username),
      fetchTotalCommits(username),
    ]);

    return NextResponse.json(
      {
        profile,
        repos,
        events,
        totalCommits,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=59",
        },
      },
    );
  } catch (error: any) {
    const status = error.message.includes("404") ? 404 : 500;
    return NextResponse.json({ error: error.message }, { status });
  }
}
