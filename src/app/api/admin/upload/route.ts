import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import {
  IMAGE_TYPES,
  MAX_UPLOAD_BYTES,
  type SupportedImageType,
} from "@/lib/image-validation";
import {
  getSupabaseAdminClient,
  SITE_IMAGES_BUCKET,
} from "@/lib/supabase-admin";

export const runtime = "nodejs";

function isSupportedImageType(type: unknown): type is SupportedImageType {
  return typeof type === "string" && Object.hasOwn(IMAGE_TYPES, type);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return NextResponse.json(
      { error: "Supabase image uploads are not configured on the server yet." },
      { status: 503 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) {
    return NextResponse.json({ error: "Invalid image upload request." }, { status: 413 });
  }

  let upload: { type?: unknown; size?: unknown } | null;
  try {
    upload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid image upload request." }, { status: 400 });
  }

  if (
    typeof upload !== "object" ||
    upload === null ||
    !isSupportedImageType(upload.type) ||
    typeof upload.size !== "number" ||
    !Number.isInteger(upload.size) ||
    upload.size <= 0
  ) {
    return NextResponse.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  if (upload.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Image must be 8 MB or smaller." }, { status: 413 });
  }

  try {
    const path = `${randomUUID()}.${IMAGE_TYPES[upload.type]}`;
    const { data, error } = await getSupabaseAdminClient()
      .storage
      .from(SITE_IMAGES_BUCKET)
      .createSignedUploadUrl(path, { upsert: false });

    if (error) throw error;
    return NextResponse.json(
      { path, token: data.token },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    console.error("Could not create a signed image upload:", error);
    return NextResponse.json(
      { error: "Could not prepare the image upload." },
      { status: 500 },
    );
  }
}
