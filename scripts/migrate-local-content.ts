import { loadEnvConfig } from "@next/env";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { getImageSignature, IMAGE_TYPES, MAX_UPLOAD_BYTES } from "../src/lib/image-validation";
import { isSiteContent } from "../src/lib/site-content";

loadEnvConfig(process.cwd());

const dryRun = process.argv.includes("--dry-run");
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ??
  (dryRun ? "https://dry-run.supabase.co" : undefined);
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const contentFile = path.join(process.cwd(), "data", "site-content.json");
const uploadsDirectory = path.join(process.cwd(), "data", "uploads");
const bucketName = "site-images";

function collectUploadReferences(value: unknown, references = new Set<string>()) {
  if (Array.isArray(value)) {
    for (const item of value) collectUploadReferences(item, references);
  } else if (typeof value === "object" && value !== null) {
    for (const [key, child] of Object.entries(value)) {
      if (key === "image" && typeof child === "string" && child.startsWith("/api/uploads/")) {
        references.add(child.slice("/api/uploads/".length));
      } else {
        collectUploadReferences(child, references);
      }
    }
  }
  return references;
}

function replaceUploadReferences(value: unknown, publicUrls: Map<string, string>): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => replaceUploadReferences(item, publicUrls));
  }
  if (typeof value !== "object" || value === null) return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => {
      if (key === "image" && typeof child === "string" && child.startsWith("/api/uploads/")) {
        const filename = child.slice("/api/uploads/".length);
        const publicUrl = publicUrls.get(filename);
        if (!publicUrl) {
          throw new Error(`The content references a missing local image: ${filename}`);
        }
        return [key, publicUrl];
      }
      return [key, replaceUploadReferences(child, publicUrls)];
    }),
  );
}

async function migrate() {
  if (!supabaseUrl) {
    throw new Error("Set NEXT_PUBLIC_SUPABASE_URL before migrating local content.");
  }
  if (!dryRun && !serviceRoleKey) {
    throw new Error("Set SUPABASE_SERVICE_ROLE_KEY before migrating local content.");
  }

  const parsedUrl = new URL(supabaseUrl);
  if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost") {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use HTTPS outside local development.");
  }

  const source: unknown = JSON.parse(await readFile(contentFile, "utf8"));
  const uploadEntries = await readdir(uploadsDirectory, { withFileTypes: true });
  const unsupportedFiles = uploadEntries
    .filter((entry) => entry.isFile() && !/^[a-zA-Z0-9-]+\.(jpg|png|webp)$/.test(entry.name))
    .map((entry) => entry.name);
  if (unsupportedFiles.length > 0) {
    throw new Error(
      `Unsupported files were found in data/uploads: ${unsupportedFiles.join(", ")}`,
    );
  }
  const uploadFiles = uploadEntries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .sort();
  if (uploadFiles.length === 0) {
    throw new Error("No supported images were found in data/uploads.");
  }

  let supabase: SupabaseClient | null = null;
  if (!dryRun) {
    if (!serviceRoleKey) {
      throw new Error("Set SUPABASE_SERVICE_ROLE_KEY before migrating local content.");
    }
    supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    });
  }
  const publicUrls = new Map(
    uploadFiles.map((filename) => [
      filename,
      supabase
        ? supabase.storage.from(bucketName).getPublicUrl(filename).data.publicUrl
        : `${supabaseUrl}/storage/v1/object/public/${bucketName}/${filename}`,
    ]),
  );
  const migratedContent = replaceUploadReferences(source, publicUrls);
  if (!isSiteContent(migratedContent, supabaseUrl)) {
    throw new Error("The local content is invalid or cannot be mapped to the Supabase image bucket.");
  }

  const references = collectUploadReferences(source);
  const fileData = await Promise.all(
    uploadFiles.map(async (filename) => {
      const filePath = path.join(uploadsDirectory, filename);
      const buffer = await readFile(filePath);
      const expectedExtension = filename.slice(filename.lastIndexOf(".") + 1);
      const signature = getImageSignature(buffer);
      if (
        buffer.length === 0 ||
        buffer.length > MAX_UPLOAD_BYTES ||
        !signature ||
        signature.extension !== expectedExtension ||
        IMAGE_TYPES[signature.type] !== expectedExtension
      ) {
        throw new Error(`The local image is invalid or exceeds 8 MB: ${filename}`);
      }
      return { filename, buffer, contentType: signature.type };
    }),
  );

  if (dryRun) {
    console.log(
      `Dry run passed: ${migratedContent.stories.length} stories, ` +
        `${migratedContent.destinations.length} destinations, ` +
        `${migratedContent.gallery.length} gallery entries, ` +
        `${fileData.length} images (${references.size} referenced).`,
    );
    return;
  }
  if (!supabase) {
    throw new Error("Could not initialize Supabase for the migration.");
  }

  const { data: existing, error: lookupError } = await supabase
    .from("site_content")
    .select("id")
    .eq("id", "main")
    .maybeSingle();
  if (lookupError) {
    throw new Error("Could not check whether Supabase content already exists.", {
      cause: lookupError,
    });
  }
  if (existing) {
    throw new Error(
      "Supabase already has website content. Migration stopped to prevent overwriting it.",
    );
  }

  for (const file of fileData) {
    const { error } = await supabase.storage.from(bucketName).upload(
      file.filename,
      file.buffer,
      { cacheControl: "31536000", contentType: file.contentType, upsert: true },
    );
    if (error) {
      throw new Error(`Could not migrate image ${file.filename}.`, { cause: error });
    }
  }

  const { error: insertError } = await supabase
    .from("site_content")
    .insert({ id: "main", content: migratedContent });
  if (insertError) {
    throw new Error("Could not migrate site content to Supabase.", { cause: insertError });
  }

  const { data: saved, error: verifyError } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .single();
  if (verifyError || !isSiteContent(saved?.content, supabaseUrl)) {
    throw new Error("Supabase migration verification failed.", { cause: verifyError });
  }

  console.log(
    `Migration complete: ${fileData.length} images (${references.size} referenced) and ` +
      `${saved.content.stories.length} stories are in Supabase.`,
  );
}

migrate().catch((error: unknown) => {
  console.error("Local content migration failed:", error);
  process.exitCode = 1;
});
