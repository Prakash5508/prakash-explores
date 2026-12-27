import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import { getImageSignature, MAX_UPLOAD_BYTES } from "@/lib/image-validation";
import {
  getSupabaseAdminClient,
  SITE_IMAGES_BUCKET,
} from "@/lib/supabase-admin";

export const runtime = "nodejs";

const imagePathPattern = /^[a-f0-9-]{36}\.(jpg|png|webp)$/;
const allowedExtensions = ["jpg", "png", "webp"];

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return origin !== null && origin === new URL(request.url).origin;
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) {
    return NextResponse.json({ error: "Invalid upload completion request." }, { status: 413 });
  }

  let body: { path?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid upload completion request." }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    typeof body.path !== "string" ||
    !imagePathPattern.test(body.path)
  ) {
    return NextResponse.json({ error: "Invalid uploaded image." }, { status: 400 });
  }

  const path = body.path;
  const extension = path.slice(path.lastIndexOf(".") + 1);
  if (!allowedExtensions.includes(extension)) {
    return NextResponse.json({ error: "Invalid uploaded image." }, { status: 400 });
  }

  try {
    const storage = getSupabaseAdminClient().storage.from(SITE_IMAGES_BUCKET);
    const { data: image, error } = await storage.download(path);
    if (error) throw error;
    if (image.size === 0 || image.size > MAX_UPLOAD_BYTES) {
      await removeInvalidUpload(path);
      return NextResponse.json(
        { error: "Image must be larger than 0 bytes and 8 MB or smaller." },
        { status: 413 },
      );
    }

    const buffer = Buffer.from(await image.arrayBuffer());
    const signature = getImageSignature(buffer);
    if (!signature || signature.extension !== extension || image.type !== signature.type) {
      await removeInvalidUpload(path);
      return NextResponse.json(
        { error: "Use a valid JPEG, PNG, or WebP image." },
        { status: 415 },
      );
    }

    return NextResponse.json(
      {
        image: storage.getPublicUrl(path).data.publicUrl,
      },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error("Could not verify uploaded image:", error);
    return NextResponse.json({ error: "Could not verify the uploaded image." }, { status: 500 });
  }
}

async function removeInvalidUpload(path: string) {
  const { error } = await getSupabaseAdminClient()
    .storage
    .from(SITE_IMAGES_BUCKET)
    .remove([path]);
  if (error) {
    console.error("Could not remove an invalid uploaded image:", error);
  }
}
