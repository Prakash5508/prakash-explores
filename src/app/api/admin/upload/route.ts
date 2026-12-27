import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const FILE_SIGNATURES = [
  {
    type: "image/jpeg",
    extension: "jpg",
    matches: (file: Buffer) => file.length >= 3 && file[0] === 0xff && file[1] === 0xd8 && file[2] === 0xff,
  },
  {
    type: "image/png",
    extension: "png",
    matches: (file: Buffer) =>
      file.length >= 8 &&
      file.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  },
  {
    type: "image/webp",
    extension: "webp",
    matches: (file: Buffer) =>
      file.length >= 12 &&
      file.toString("ascii", 0, 4) === "RIFF" &&
      file.toString("ascii", 8, 12) === "WEBP",
  },
] as const;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
  }

  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_UPLOAD_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "Image must be 8 MB or smaller." }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid image upload." }, { status: 400 });
  }

  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) {
    return NextResponse.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  if (image.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Image must be 8 MB or smaller." }, { status: 413 });
  }

  const buffer = Buffer.from(await image.arrayBuffer());
  const signature = FILE_SIGNATURES.find((candidate) => candidate.matches(buffer));
  if (!signature || image.type !== signature.type) {
    return NextResponse.json(
      { error: "Use a valid JPEG, PNG, or WebP image." },
      { status: 415 },
    );
  }

  const filename = `${randomUUID()}.${signature.extension}`;
  const uploadDirectory = path.join(process.cwd(), "data", "uploads");
  try {
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(path.join(uploadDirectory, filename), buffer, { flag: "wx" });
  } catch (error) {
    console.error("Could not store uploaded image:", error);
    return NextResponse.json(
      { error: "Could not save the image to local storage." },
      { status: 500 },
    );
  }

  return NextResponse.json({ image: `/api/uploads/${filename}` });
}
