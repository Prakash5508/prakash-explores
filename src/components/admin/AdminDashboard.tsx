"use client";

import { useEffect, useState, type ChangeEvent, type Dispatch, type ReactNode, type SetStateAction } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import {
  ArrowUpRight,
  Camera,
  Compass,
  Film,
  Home,
  LayoutDashboard,
  LogOut,
  Map,
  Mountain,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  SiteContent,
} from "@/lib/site-content";

type SectionId =
  | "overview"
  | "stories"
  | "destinations"
  | "gallery"
  | "films"
  | "home"
  | "pilgrimage"
  | "settings";

const sections: { id: SectionId; label: string; icon: typeof Map }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "stories", label: "Travel stories", icon: Map },
  { id: "destinations", label: "Destinations", icon: Compass },
  { id: "gallery", label: "Photo journal", icon: Camera },
  { id: "films", label: "Films & Reels", icon: Film },
  { id: "home", label: "Home & about", icon: Home },
  { id: "pilgrimage", label: "Pilgrimage", icon: Mountain },
  { id: "settings", label: "Settings", icon: Settings },
];

const sectionTitles: Record<Exclude<SectionId, "overview">, string> = {
  stories: "Travel stories",
  destinations: "Destinations",
  gallery: "Photo journal",
  films: "Films & Reels",
  home: "Home & about",
  pilgrimage: "Pilgrimage",
  settings: "Website settings",
};

export default function AdminDashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/admin/content", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Could not load website content.");
        if (active) setContent(result as SiteContent);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load website content.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function saveContent() {
    if (!content) return;
    setError("");
    setStatus("");
    setIsSaving(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not save website content.");
      setStatus("Changes saved and published.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save website content.");
    } finally {
      setIsSaving(false);
    }
  }

  async function logout() {
    setLogoutError("");
    setIsLoggingOut(true);
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) {
        setLogoutError("Could not sign out. Please try again.");
        return;
      }
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setLogoutError("Could not reach the server. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <main className="admin-shell min-h-screen px-4 py-8 sm:px-7 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-white/10 bg-[#151a17]/90 p-4 lg:sticky lg:top-8">
          <Link href="/" className="mb-6 flex items-center gap-3 px-3 py-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#c5a477]/30 bg-[#c5a477]/10 text-[#d9b98b]">
              <Compass size={19} />
            </span>
            <span>
              <strong className="block text-sm tracking-wide text-[#f5f2e9]">PR E X</strong>
              <span className="text-[10px] tracking-[0.18em] text-white/40">CONTENT STUDIO</span>
            </span>
          </Link>

          <nav aria-label="Dashboard sections" className="grid grid-cols-2 gap-1 lg:grid-cols-1">
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                key={id}
                onClick={() => {
                  setActiveSection(id);
                  setError("");
                  setStatus("");
                }}
                aria-current={id === activeSection ? "page" : undefined}
                className={`flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 text-left text-xs transition ${
                  id === activeSection
                    ? "bg-[#c5a477]/15 text-[#e2c39a]"
                    : "text-white/55 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <Icon size={16} className="shrink-0" />
                <span className="min-w-0 flex-1 truncate">{label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-5 border-t border-white/10 pt-4">
            {logoutError && <p role="alert" className="px-3 pb-2 text-xs text-red-200">{logoutError}</p>}
            <button
              type="button"
              onClick={logout}
              disabled={isLoggingOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs text-white/50 transition hover:bg-white/[0.04] hover:text-white"
            >
              <LogOut size={16} />
              {isLoggingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#151a17]/75 px-5 py-4 sm:px-7">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-[#c5a477]">YOUR WEBSITE</p>
              <h1 className="mt-1 font-heading text-2xl text-[#f5f2e9]">Content dashboard</h1>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white/65 transition hover:border-[#c5a477]/50 hover:text-[#e2c39a]"
              >
                View website <ArrowUpRight size={14} />
              </Link>
              <button
                type="button"
                onClick={saveContent}
                disabled={!content || isLoading || isSaving}
                className="inline-flex items-center gap-2 rounded-full bg-[#c5a477] px-4 py-2 text-xs font-medium text-[#101511] transition hover:bg-[#dfbd91] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={14} />
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </header>

          <section className="mb-6 rounded-2xl border border-emerald-400/15 bg-emerald-950/20 p-5 sm:p-6">
            <h2 className="font-medium text-[#f5f2e9]">Persistent storage is enabled</h2>
            <p className="mt-1 text-sm leading-6 text-white/55">
              Content is saved to Supabase Postgres and photos are stored in Supabase Storage. Use Save changes to publish your edits.
            </p>
          </section>

          {error && <p role="alert" className="mb-5 rounded-xl border border-red-300/20 bg-red-950/30 px-4 py-3 text-sm text-red-200">{error}</p>}
          {status && <p role="status" className="mb-5 rounded-xl border border-emerald-300/20 bg-emerald-950/25 px-4 py-3 text-sm text-emerald-200">{status}</p>}

          {isLoading ? (
            <p className="rounded-2xl border border-white/10 bg-[#151a17]/75 p-8 text-center text-sm text-white/50">Loading website content...</p>
          ) : content ? (
            activeSection === "overview" ? (
              <Overview content={content} onSelect={setActiveSection} />
            ) : (
              <ContentEditor
                section={activeSection}
                content={content}
                setContent={setContent}
                setError={setError}
              />
            )
          ) : (
            <p className="rounded-2xl border border-white/10 bg-[#151a17]/75 p-8 text-center text-sm text-white/50">Website content could not be loaded.</p>
          )}
        </div>
      </div>
    </main>
  );
}

function Overview({
  content,
  onSelect,
}: {
  content: SiteContent;
  onSelect: (section: SectionId) => void;
}) {
  const counts: Record<string, number> = {
    stories: content.stories.length,
    destinations: content.destinations.length,
    gallery: content.gallery.length,
    films: content.reels.length,
    pilgrimage: content.pilgrimage.length,
  };
  const cards = sections.filter((section) => section.id !== "overview" && section.id !== "settings");

  return (
    <section>
      <div className="mb-5">
        <h2 className="font-heading text-2xl text-[#f5f2e9]">Website content</h2>
        <p className="mt-1 text-sm text-white/45">Choose a section to edit and publish it to your website.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            onClick={() => onSelect(id)}
            className="group rounded-2xl border border-white/10 bg-[#151a17]/75 p-5 text-left transition hover:-translate-y-0.5 hover:border-[#c5a477]/35"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-[#d2b185]"><Icon size={18} /></span>
              <ArrowUpRight size={15} className="text-white/30 transition group-hover:text-[#c5a477]" />
            </div>
            <p className="mt-5 text-sm font-medium text-white/80">{label}</p>
            <p className="mt-1 text-xs text-white/40">{counts[id] ?? "Edit content"} {counts[id] ? "items" : ""}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

function ContentEditor({
  section,
  content,
  setContent,
  setError,
}: {
  section: Exclude<SectionId, "overview">;
  content: SiteContent;
  setContent: Dispatch<SetStateAction<SiteContent | null>>;
  setError: (message: string) => void;
}) {
  const updateText = (key: "storiesIntro" | "pilgrimageIntro", value: string) =>
    setContent((current) => current && ({ ...current, [key]: value }));

  return (
    <section className="rounded-2xl border border-white/10 bg-[#151a17]/75 p-5 sm:p-7">
      <div className="mb-7">
        <p className="text-[10px] tracking-[0.2em] text-[#c5a477]">EDIT CONTENT</p>
        <h2 className="mt-1 font-heading text-2xl text-[#f5f2e9]">{sectionTitles[section]}</h2>
      </div>
      {section === "home" && (
        <div className="space-y-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Hero eyebrow" value={content.hero.eyebrow} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, eyebrow: value } }))} />
            <TextField label="Hero title — first line" value={content.hero.titleLine1} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, titleLine1: value } }))} />
            <TextField label="Hero title — second line" value={content.hero.titleLine2} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, titleLine2: value } }))} />
            <TextField label="Hero location" value={content.hero.location} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, location: value } }))} />
            <TextField label="Hero first sentence" value={content.hero.descriptionLine1} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, descriptionLine1: value } }))} />
            <TextField label="Hero second sentence" value={content.hero.descriptionLine2} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, descriptionLine2: value } }))} />
            <TextField label="Hero signature" value={content.hero.signature} onChange={(value) => setContent((current) => current && ({ ...current, hero: { ...current.hero, signature: value } }))} />
          </div>
          <ImageField label="Hero background photo" value={content.hero.image} onChange={(image) => setContent((current) => current && ({ ...current, hero: { ...current.hero, image } }))} setError={setError} />
          <div className="border-t border-white/10 pt-7">
            <h3 className="mb-4 font-heading text-xl text-[#f5f2e9]">About section</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Eyebrow" value={content.about.eyebrow} onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, eyebrow: value } }))} />
              <TextField label="Heading" value={content.about.titleLine1} onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, titleLine1: value } }))} />
              <TextField label="Italic heading" value={content.about.titleLine2} onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, titleLine2: value } }))} />
              <TextField label="Photo caption" value={content.about.imageCaption} onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, imageCaption: value } }))} />
              <TextField label="Button label" value={content.about.linkLabel} onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, linkLabel: value } }))} />
              <TextField label="About paragraph 1" value={content.about.paragraph1} multiline onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, paragraph1: value } }))} />
              <TextField label="About paragraph 2" value={content.about.paragraph2} multiline onChange={(value) => setContent((current) => current && ({ ...current, about: { ...current.about, paragraph2: value } }))} />
            </div>
            <div className="mt-4"><ImageField label="About photo" value={content.about.image} onChange={(image) => setContent((current) => current && ({ ...current, about: { ...current.about, image } }))} setError={setError} /></div>
          </div>
        </div>
      )}
      {section === "stories" && (
        <div className="space-y-5">
          <TextField label="Travel stories introduction" value={content.storiesIntro} multiline onChange={(value) => updateText("storiesIntro", value)} />
          <EntityList
            items={content.stories}
            label="Travel story"
            create={() => ({ id: crypto.randomUUID(), year: String(new Date().getFullYear()), date: "", place: "", title: "New story", description: "", image: null })}
            onChange={(stories) => setContent((current) => current && ({ ...current, stories }))}
            setError={setError}
            render={(item, update) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Year" value={item.year} onChange={(value) => update("year", value)} />
                <TextField label="Date" value={item.date} onChange={(value) => update("date", value)} />
                <TextField label="Place" value={item.place} onChange={(value) => update("place", value)} />
                <TextField label="Title" value={item.title} onChange={(value) => update("title", value)} />
                <TextField label="Description" value={item.description} multiline onChange={(value) => update("description", value)} />
                <ImageField label="Story photo" value={item.image} onChange={(image) => update("image", image)} setError={setError} />
              </div>
            )}
          />
        </div>
      )}
      {section === "destinations" && (
        <EntityList
          items={content.destinations}
          label="Destination"
          create={() => ({ id: crypto.randomUUID(), name: "NEW DESTINATION", subtitle: "", location: "", image: null })}
          onChange={(destinations) => setContent((current) => current && ({ ...current, destinations }))}
          setError={setError}
          render={(item, update) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Name" value={item.name} onChange={(value) => update("name", value)} />
              <TextField label="Location" value={item.location} onChange={(value) => update("location", value)} />
              <TextField label="Subtitle" value={item.subtitle} onChange={(value) => update("subtitle", value)} />
              <ImageField label="Cover photo" value={item.image} onChange={(image) => update("image", image)} setError={setError} />
            </div>
          )}
        />
      )}
      {section === "gallery" && (
        <EntityList
          items={content.gallery}
          label="Photo journal item"
          create={() => ({ id: crypto.randomUUID(), image: null, title: "NEW PHOTO", category: "TRAVEL", className: "" })}
          onChange={(gallery) => setContent((current) => current && ({ ...current, gallery }))}
          setError={setError}
          render={(item, update) => (
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Title" value={item.title} onChange={(value) => update("title", value)} />
              <TextField label="Category" value={item.category} onChange={(value) => update("category", value)} />
              <ImageField label="Photo" value={item.image} onChange={(image) => update("image", image)} setError={setError} />
            </div>
          )}
        />
      )}
      {section === "films" && (
        <div className="space-y-5">
          <TextField label="Instagram profile URL" value={content.instagramProfile} onChange={(value) => setContent((current) => current && ({ ...current, instagramProfile: value }))} />
          <EntityList
            items={content.reels}
            label="Instagram Reel"
            create={() => ({ id: `new-${crypto.randomUUID()}`, title: "New Reel", caption: "" })}
            onChange={(reels) => setContent((current) => current && ({ ...current, reels }))}
            setError={setError}
            render={(item, update) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Reel shortcode (from Instagram URL)" value={item.id} onChange={(value) => update("id", value)} />
                <TextField label="Title" value={item.title} onChange={(value) => update("title", value)} />
                <TextField label="Caption" value={item.caption} multiline onChange={(value) => update("caption", value)} />
              </div>
            )}
          />
        </div>
      )}
      {section === "pilgrimage" && (
        <div className="space-y-5">
          <TextField label="Section introduction" value={content.pilgrimageIntro} multiline onChange={(value) => updateText("pilgrimageIntro", value)} />
          <EntityList
            items={content.pilgrimage}
            label="Pilgrimage progress"
            create={() => ({ name: "New pilgrimage", completed: 0, total: 1 })}
            onChange={(pilgrimage) => setContent((current) => current && ({ ...current, pilgrimage }))}
            setError={setError}
            render={(item, update) => (
              <div className="grid gap-4 sm:grid-cols-3">
                <TextField label="Name" value={item.name} onChange={(value) => update("name", value)} />
                <NumberField label="Completed" value={item.completed} onChange={(value) => update("completed", value)} />
                <NumberField label="Total" value={item.total} onChange={(value) => update("total", value)} />
              </div>
            )}
          />
        </div>
      )}
      {section === "settings" && (
        <div className="space-y-4">
          <TextField label="Instagram profile URL" value={content.instagramProfile} onChange={(value) => setContent((current) => current && ({ ...current, instagramProfile: value }))} />
          <p className="text-xs leading-5 text-white/45">This profile link is used by the Connect button and Films page. Keep it on instagram.com.</p>
          <p className="rounded-xl border border-white/10 bg-black/10 p-4 text-xs leading-5 text-white/50">Content is stored in Supabase Postgres and uploaded photos are stored in the site-images Supabase Storage bucket.</p>
        </div>
      )}
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
}) {
  const className = "admin-input";
  return (
    <label className="block text-xs text-white/65">
      <span className="mb-2 block">{label}</span>
      {multiline ? (
        <textarea className={`${className} min-h-24 resize-y`} maxLength={5000} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input className={className} maxLength={500} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="block text-xs text-white/65">
      <span className="mb-2 block">{label}</span>
      <input className="admin-input" type="number" min={0} max={10000} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function ImageField({
  label,
  value,
  onChange,
  setError,
}: {
  label: string;
  value: string | null;
  onChange: (value: string | null) => void;
  setError: (message: string) => void;
}) {
  const [isUploading, setIsUploading] = useState(false);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setIsUploading(true);
    try {
      const response = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: file.type, size: file.size }),
      });
      const result: { path?: unknown; token?: unknown; error?: unknown } = await response.json();
      if (!response.ok) {
        throw new Error(
          typeof result.error === "string" ? result.error : "Could not prepare the image upload.",
        );
      }
      if (typeof result.path !== "string" || typeof result.token !== "string") {
        throw new Error("The server returned an invalid upload authorization.");
      }

      const supabase = getSupabaseBrowserClient();
      const { error: uploadError } = await supabase.storage
        .from("site-images")
        .uploadToSignedUrl(result.path, result.token, file, {
          cacheControl: "31536000",
          contentType: file.type,
        });
      if (uploadError) throw new Error(uploadError.message);

      const completionResponse = await fetch("/api/admin/upload/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: result.path }),
      });
      const completion: { image?: unknown; error?: unknown } = await completionResponse.json();
      if (!completionResponse.ok) {
        throw new Error(
          typeof completion.error === "string"
            ? completion.error
            : "Could not verify the uploaded image.",
        );
      }
      if (typeof completion.image !== "string") {
        throw new Error("The server returned an invalid image URL.");
      }
      onChange(completion.image);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not upload the image.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div>
      <span className="mb-2 block text-xs text-white/65">{label}</span>
      <div className="flex flex-wrap items-center gap-3">
        {value ? (
          <Image src={value} alt="" width={112} height={80} className="h-20 w-28 rounded-lg border border-white/10 object-cover" />
        ) : (
          <div className="grid h-20 w-28 place-items-center rounded-lg border border-dashed border-white/15 text-white/30"><Camera size={20} /></div>
        )}
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-white/70 transition hover:border-[#c5a477]/50 hover:text-[#e2c39a]">
          <Upload size={14} />
          {isUploading ? "Uploading..." : "Choose photo"}
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={isUploading} onChange={upload} />
        </label>
        {value && (
          <button type="button" onClick={() => onChange(null)} className="text-xs text-white/40 underline hover:text-white/70">Remove</button>
        )}
      </div>
      <p className="mt-2 text-[10px] text-white/35">JPEG, PNG or WebP · up to 8 MB</p>
    </div>
  );
}

function EntityList<T>({
  items,
  label,
  create,
  onChange,
  render,
}: {
  items: T[];
  label: string;
  create: () => T;
  onChange: (items: T[]) => void;
  setError: (message: string) => void;
  render: (
    item: T,
    update: <K extends keyof T>(key: K, value: T[K]) => void,
  ) => ReactNode;
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const itemKey =
          typeof item === "object" &&
          item !== null &&
          "id" in item &&
          typeof item.id === "string"
            ? item.id
            : String(index);
        const update = <K extends keyof T>(key: K, value: T[K]) => {
          onChange(items.map((entry, entryIndex) =>
            entryIndex === index ? { ...entry, [key]: value } : entry,
          ));
        };
        return (
          <article key={itemKey} className="rounded-xl border border-white/10 bg-black/10 p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-medium text-[#d9b98b]">{label} {index + 1}</h3>
              <button type="button" onClick={() => onChange(items.filter((_, entryIndex) => entryIndex !== index))} aria-label={`Delete ${label.toLowerCase()} ${index + 1}`} className="rounded-lg p-2 text-white/35 transition hover:bg-red-400/10 hover:text-red-200">
                <Trash2 size={16} />
              </button>
            </div>
            {render(item, update)}
          </article>
        );
      })}
      <button type="button" onClick={() => onChange([...items, create()])} className="inline-flex items-center gap-2 rounded-full border border-[#c5a477]/30 px-4 py-2.5 text-xs text-[#d9b98b] transition hover:bg-[#c5a477]/10">
        <Plus size={15} /> Add {label.toLowerCase()}
      </button>
    </div>
  );
}
