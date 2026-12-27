import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const imageTypes = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
} as const;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const match = /^([a-zA-Z0-9-]+)\.(jpg|png|webp)$/.exec(filename);
  if (!match) {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }

  const [, , extension] = match;
  const imagePath = path.join(process.cwd(), "data", "uploads", filename);
  try {
    const image = await readFile(imagePath);
    return new Response(new Uint8Array(image), {
      headers: {
        "Content-Type": imageTypes[extension as keyof typeof imageTypes],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }
    console.error("Could not read uploaded image:", error);
    return NextResponse.json({ error: "Could not read image." }, { status: 500 });
  }
}
