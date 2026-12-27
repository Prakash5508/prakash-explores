import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import { readSiteContent, saveSiteContent } from "@/lib/site-content-store";
import { isSiteContent } from "@/lib/site-content";

export const runtime = "nodejs";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return isValidAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin !== null && origin === new URL(request.url).origin;
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    return NextResponse.json(await readSiteContent(), {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    console.error("Could not read website content:", error);
    return NextResponse.json(
      { error: "Could not read saved website content." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 1_000_000) {
    return NextResponse.json({ error: "Content payload is too large." }, { status: 413 });
  }

  let content: unknown;
  try {
    content = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON content." }, { status: 400 });
  }
  if (!isSiteContent(content)) {
    return NextResponse.json(
      { error: "Content is invalid. Check the image paths, Instagram links, and field values." },
      { status: 400 },
    );
  }

  try {
    await saveSiteContent(content);
    for (const pathname of [
      "/",
      "/my-journey",
      "/destinations",
      "/films",
      "/pilgrimage",
    ]) {
      revalidatePath(pathname);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not save website content:", error);
    return NextResponse.json(
      { error: "Could not save website content to local storage." },
      { status: 500 },
    );
  }
}
