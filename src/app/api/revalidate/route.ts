import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { REPOS_CACHE_TAG } from "@/lib/github";

/**
 * On-demand revalidation: refreshes the GitHub project data without a redeploy.
 *
 *   curl -X POST https://your-site.vercel.app/api/revalidate \
 *        -H "Authorization: Bearer $REVALIDATE_SECRET"
 *
 * You can call it from a GitHub webhook (on push) or a GitHub Action.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const auth = request.headers.get("authorization");

  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  // "max": visitors keep getting the cached page while fresh data loads.
  revalidateTag(REPOS_CACHE_TAG, "max");
  return NextResponse.json({ ok: true, revalidated: REPOS_CACHE_TAG, at: Date.now() });
}
