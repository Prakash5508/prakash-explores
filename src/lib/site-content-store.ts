import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { defaultSiteContent, isSiteContent, type SiteContent } from "@/lib/site-content";

const dataDirectory = path.join(process.cwd(), "data");
const contentFile = path.join(dataDirectory, "site-content.json");
let writeQueue = Promise.resolve();

export async function readSiteContent(): Promise<SiteContent> {
  let serialized: string;
  try {
    serialized = await readFile(contentFile, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return structuredClone(defaultSiteContent);
    }
    throw error;
  }

  let content: unknown;
  try {
    content = JSON.parse(serialized);
  } catch (error) {
    throw new Error("The saved site content file contains invalid JSON.", { cause: error });
  }

  if (!isSiteContent(content)) {
    throw new Error("The saved site content file does not match the supported content format.");
  }
  return content;
}

export async function saveSiteContent(content: SiteContent) {
  if (!isSiteContent(content)) {
    throw new Error("The submitted site content is invalid.");
  }

  const operation = writeQueue.then(async () => {
    await mkdir(dataDirectory, { recursive: true });
    const temporaryFile = path.join(dataDirectory, `site-content.${randomUUID()}.tmp`);
    await writeFile(temporaryFile, `${JSON.stringify(content, null, 2)}\n`, "utf8");
    await rename(temporaryFile, contentFile);
  });
  writeQueue = operation.catch(() => undefined);
  await operation;
}
