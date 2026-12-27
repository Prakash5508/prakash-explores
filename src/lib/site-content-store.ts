import { isSiteContent, type SiteContent } from "@/lib/site-content";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

export async function readSiteContent(): Promise<SiteContent> {
  const { data, error } = await getSupabaseAdminClient()
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    throw new Error("Could not read website content from Supabase.", { cause: error });
  }
  if (!data) {
    throw new Error(
      "Website content has not been migrated to Supabase. Run the local content migration before serving the site.",
    );
  }
  if (!isSiteContent(data.content)) {
    throw new Error("The saved Supabase content does not match the supported content format.");
  }
  return data.content;
}

export async function saveSiteContent(content: SiteContent) {
  if (!isSiteContent(content)) {
    throw new Error("The submitted site content is invalid.");
  }

  const { error } = await getSupabaseAdminClient()
    .from("site_content")
    .upsert({ id: "main", content, updated_at: new Date().toISOString() });

  if (error) {
    throw new Error("Could not save website content to Supabase.", { cause: error });
  }
}
