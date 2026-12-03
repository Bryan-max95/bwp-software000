import { NextRequest, NextResponse } from "next/server";
import { sql } from "@/lib/server/db";
import { issueVisitorProof, localDestination, readChallenge, verificationSeconds, visitorCookie } from "@/lib/visitor-proof";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length")) > 4096) return new Response(null, { status: 413 });
  const data = await request.formData().catch(() => null);
  const asText = (name: string) => String(data?.get(name) ?? "");
  const destination = localDestination(asText("volver"));
  const json = request.headers.get("accept")?.includes("application/json");
  function result(status: number, state: string) {
    const url = new URL("/verificacion", request.url);
    url.searchParams.set("volver", destination);
    url.searchParams.set("estado", state);
    const response = json ? NextResponse.json({ state }, { status }) :
      NextResponse.redirect(status === 200 ? new URL(destination, request.url) : url, 303);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  const challenge = await readChallenge(asText("reto"));
  if (!challenge) return result(410, "expired");
  const answer = asText("codigo").trim();
  try {
    // PostgreSQL consumes a signed challenge once, including concurrent or incorrect submissions.
    const used = await sql.begin(async tx => {
      await tx`DELETE FROM visitor_challenge_uses WHERE expires_at < now()`;
      return tx`INSERT INTO visitor_challenge_uses (challenge_id, expires_at)
        VALUES (${challenge.id}, to_timestamp(${challenge.expires}))
        ON CONFLICT DO NOTHING RETURNING challenge_id`;
    });
    if (!used.length) return result(409, "expired");
    if (answer !== challenge.digits) return result(422, "incorrect");
    const response = result(200, "verified");
    response.cookies.set(visitorCookie, await issueVisitorProof(), { httpOnly:true, secure:process.env.NODE_ENV==="production", sameSite:"lax", path:"/", maxAge:verificationSeconds });
    return response;
  } catch {
    return result(503, "unavailable");
  }
}
