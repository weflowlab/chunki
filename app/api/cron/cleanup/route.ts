import { logError } from "@/lib/actions/log";
import { deleteExpiredInquiries } from "@/lib/retention";

/** Vercel Cron이 CRON_SECRET을 Authorization 헤더로 보내 호출한다(vercel.json). */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    return Response.json({ deleted: await deleteExpiredInquiries() });
  } catch (error) {
    logError("cleanup", error);
    return Response.json({ error: "failed" }, { status: 500 });
  }
}
