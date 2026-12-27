export type ImagePath = string | null;

export type TravelStory = {
  id: string;
  year: string;
  date: string;
  place: string;
  title: string;
  description: string;
  image: ImagePath;
};

export type Destination = {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  image: ImagePath;
};

export type JournalPhoto = {
  id: string;
  image: ImagePath;
  title: string;
  category: string;
  className: string;
};

export type Reel = {
  id: string;
  title: string;
  caption: string;
};

export type PilgrimageProgress = {
  name: string;
  completed: number;
  total: number;
};

export type SiteContent = {
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    descriptionLine1: string;
    descriptionLine2: string;
    location: string;
    signature: string;
    image: ImagePath;
  };
  about: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    paragraph1: string;
    paragraph2: string;
    image: ImagePath;
    imageCaption: string;
    linkLabel: string;
  };
  storiesIntro: string;
  stories: TravelStory[];
  destinations: Destination[];
  gallery: JournalPhoto[];
  reels: Reel[];
  pilgrimageIntro: string;
  pilgrimage: PilgrimageProgress[];
  instagramProfile: string;
};

export const defaultSiteContent: SiteContent = {
  hero: {
    eyebrow: "A JOURNEY BEYOND BOUNDARIES",
    titleLine1: "FIND YOUR",
    titleLine2: "WILD.",
    descriptionLine1: "Roads that lead to stories. Mountains that leave a mark.",
    descriptionLine2: "Every journey has a world waiting to be discovered.",
    location: "INDIA & BEYOND",
    signature: "PRAKASH EXPLORES",
    image: "/images/himalaya-bg.jpg",
  },
  about: {
    eyebrow: "A LITTLE ABOUT ME",
    titleLine1: "NOT JUST PLACES.",
    titleLine2: "Stories I've lived.",
    paragraph1:
      "For me, travelling is more than reaching a destination. It's about discovering new perspectives, experiencing different cultures, finding peace in the mountains and creating memories along the way.",
    paragraph2:
      "Through Prakash Explores, I share my journeys, travel moments and the stories that make every place special.",
    image: "/images/my-story.jpeg",
    imageCaption: "THE JOURNEY CONTINUES",
    linkLabel: "EXPLORE MY JOURNEY",
  },
  storiesIntro:
    "In my second year of college, I started dreaming of exploring all of India first, then travelling beyond. My early family trips are a blur, but these are the journeys I remember.",
  stories: [
    { id: "vaishno-devi-april-2023", year: "2023", date: "1 APRIL 2023", place: "JAMMU & KASHMIR", title: "My first college journey", description: "During Chaitra Navratri, I reached Bhawan after trekking through the night in heavy rain.", image: null },
    { id: "darjeeling-july-2023", year: "2023", date: "3–5 JULY 2023", place: "WEST BENGAL", title: "Three days in Darjeeling", description: "I spent three days exploring Darjeeling's well-known places before continuing my journey.", image: null },
    { id: "kamakhya-july-2023", year: "2023", date: "6 JULY 2023", place: "ASSAM", title: "On to Kamakhya", description: "The day after Darjeeling, I continued on to Kamakhya.", image: null },
    { id: "kolkata-july-2023", year: "2023", date: "24 JULY 2023", place: "WEST BENGAL", title: "Kolkata and Mayapur", description: "I visited Mayapur and Victoria Memorial, along with other places around Kolkata.", image: null },
    { id: "delhi-september-2023", year: "2023", date: "SEPTEMBER 2023", place: "DELHI", title: "Exploring Delhi", description: "I spent the month exploring some of Delhi's famous places.", image: null },
    { id: "kedarnath-may-2025", year: "2025", date: "8–9 MAY 2025", place: "UTTARAKHAND", title: "Kedarnath", description: "I made the journey to Kedarnath over two days.", image: null },
    { id: "badrinath-may-2025", year: "2025", date: "11–14 MAY 2025", place: "UTTARAKHAND", title: "Badrinath, Mana and Vasudhara", description: "From Badrinath, I visited Mana Village and took on the Vasudhara trek.", image: null },
    { id: "manimahesh-august", year: "2025", date: "15–18 AUGUST", place: "HIMACHAL PRADESH", title: "Manimahesh Kailash trek", description: "I set out on the Manimahesh Kailash trek, a journey that took four days.", image: null },
    { id: "chhath-bihar-october", year: "2025", date: "OCTOBER", place: "BIHAR", title: "Chhath Puja", description: "I travelled to Bihar to celebrate Chhath Puja.", image: null },
    { id: "ujjain-january-2026", year: "2026", date: "28–29 JANUARY 2026", place: "MADHYA PRADESH", title: "Ujjain", description: "I spent two days exploring Ujjain.", image: null },
    { id: "omkareshwar-january-2026", year: "2026", date: "29–30 JANUARY 2026", place: "MADHYA PRADESH", title: "Omkareshwar", description: "From Ujjain, I continued to Omkareshwar.", image: null },
    { id: "rishikesh-march-2026", year: "2026", date: "4–5 MARCH 2026", place: "UTTARAKHAND", title: "Holi and rafting in Rishikesh", description: "I spent Holi in Rishikesh and added a river-rafting adventure to the trip.", image: null },
    { id: "vaishno-devi-march-2026", year: "2026", date: "18–19 MARCH 2026", place: "JAMMU & KASHMIR", title: "Back to Vaishno Devi", description: "I returned to Vaishno Devi for another pilgrimage.", image: null },
    { id: "puri-bhubaneswar-may-2026", year: "2026", date: "14–17 MAY 2026", place: "ODISHA", title: "Jagannath Puri and Bhubaneswar", description: "I explored Jagannath Puri and Bhubaneswar over four days.", image: null },
    { id: "mussoorie-surkanda-rishikesh-june-2026", year: "2026", date: "6–8 JUNE 2026", place: "UTTARAKHAND", title: "Mussoorie to Rishikesh", description: "This journey took me through Mussoorie, Surkanda Devi and Rishikesh.", image: null },
    { id: "kainchi-dham-bhimtal-august-2026", year: "2026", date: "15–16 AUGUST 2026", place: "UTTARAKHAND", title: "Kainchi Dham and Bhimtal", description: "I visited Kainchi Dham and Bhimtal on this two-day trip.", image: null },
    { id: "ayodhya-november-2026", year: "2026", date: "6–8 NOVEMBER 2026", place: "UTTAR PRADESH", title: "Ayodhya and Deepotsav", description: "I visited Ram Mandir and experienced Deepotsav in Ayodhya.", image: null },
    { id: "kashi-november-2026", year: "2026", date: "8–10 NOVEMBER 2026", place: "UTTAR PRADESH", title: "Kashi Vishwanath", description: "I visited Kashi Vishwanath over two days.", image: null },
  ],
  destinations: [
    { id: "varanasi-01", name: "VARANASI", subtitle: "Where spirituality meets the river", location: "UTTAR PRADESH, INDIA", image: null },
    { id: "vaishno-devi-01", name: "VAISHNO DEVI", subtitle: "A journey of faith in the mountains", location: "JAMMU & KASHMIR, INDIA", image: null },
    { id: "puri-01", name: "JAGANNATH PURI", subtitle: "Tradition, devotion and the sea", location: "ODISHA, INDIA", image: null },
  ],
  gallery: [
    { id: "photo-01", image: null, title: "THE MOUNTAINS", category: "LANDSCAPES", className: "md:col-span-2 md:row-span-2" },
    { id: "photo-02", image: null, title: "SACRED MOMENTS", category: "SPIRITUAL JOURNEYS", className: "" },
    { id: "photo-03", image: null, title: "THE OPEN ROAD", category: "ROAD TRIPS", className: "" },
    { id: "photo-04", image: null, title: "LIFE BY THE GHATS", category: "CULTURE", className: "md:col-span-2" },
  ],
  reels: [
    { id: "DU4tVpqEaWN", title: "7 places to visit in Ujjain", caption: "Share krdo 🙏😍" },
    { id: "DXZUggYkaft", title: "A temple journey with Mom", caption: "Mummy always right 🧿✨" },
    { id: "DgxSg-xxHRW", title: "Qutub Minar after dark", caption: "Qutub Minar in night 😍💗" },
  ],
  pilgrimageIntro: "A personal journey, shared one sacred place at a time.",
  pilgrimage: [
    { name: "Jyotirlingas", completed: 5, total: 12 },
    { name: "Char Dham", completed: 2, total: 4 },
    { name: "Shakti Peethas", completed: 7, total: 51 },
  ],
  instagramProfile: "https://www.instagram.com/prakashkr_18/",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasStrings(value: unknown, fields: string[]) {
  return (
    isRecord(value) &&
    fields.every((field) => typeof value[field] === "string" && value[field].length <= 5000)
  );
}

function hasImage(value: unknown, supabaseUrl?: string) {
  if (value === null) return true;
  if (typeof value !== "string" || value.length > 2048) return false;
  if (/^\/images\/[a-zA-Z0-9_-]+\.(?:jpe?g|png|webp)$/.test(value)) return true;
  if (!supabaseUrl) return false;

  try {
    const imageUrl = new URL(value);
    const storageUrl = new URL(supabaseUrl);
    return (
      imageUrl.origin === storageUrl.origin &&
      imageUrl.username === "" &&
      imageUrl.password === "" &&
      imageUrl.pathname.startsWith("/storage/v1/object/public/site-images/") &&
      /^\/storage\/v1\/object\/public\/site-images\/[a-zA-Z0-9_-]+\.(?:jpg|png|webp)$/.test(
        imageUrl.pathname,
      ) &&
      imageUrl.search === "" &&
      imageUrl.hash === ""
    );
  } catch {
    return false;
  }
}

export function isSiteContent(
  value: unknown,
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL,
): value is SiteContent {
  if (!isRecord(value)) return false;
  const heroFields = [
    "eyebrow", "titleLine1", "titleLine2", "descriptionLine1", "descriptionLine2",
    "location", "signature",
  ];
  const aboutFields = [
    "eyebrow", "titleLine1", "titleLine2", "paragraph1", "paragraph2", "imageCaption", "linkLabel",
  ];
  if (
    !hasStrings(value.hero, heroFields) ||
    !hasImage((value.hero as Record<string, unknown>).image, supabaseUrl) ||
    !hasStrings(value.about, aboutFields) ||
    !hasImage((value.about as Record<string, unknown>).image, supabaseUrl) ||
    typeof value.storiesIntro !== "string" ||
    typeof value.pilgrimageIntro !== "string" ||
    typeof value.instagramProfile !== "string" ||
    !/^https:\/\/www\.instagram\.com\/[a-zA-Z0-9._/-]+\/?$/.test(value.instagramProfile)
  ) return false;

  const arrays: [unknown, string[]][] = [
    [value.stories, ["id", "year", "date", "place", "title", "description"]],
    [value.destinations, ["id", "name", "subtitle", "location"]],
    [value.gallery, ["id", "title", "category", "className"]],
    [value.reels, ["id", "title", "caption"]],
    [value.pilgrimage, ["name"]],
  ];

  if (arrays.some(([items]) => !Array.isArray(items) || items.length > 200)) return false;

  const isValidList = (items: unknown, fields: string[], imageField = false) =>
    Array.isArray(items) &&
    items.every(
      (item) =>
        hasStrings(item, fields) &&
        (!imageField || hasImage((item as Record<string, unknown>).image, supabaseUrl)),
    );
  const hasUniqueIds = (items: unknown) =>
    Array.isArray(items) &&
    items.every(
      (item) =>
        isRecord(item) &&
        typeof item.id === "string" &&
        /^[a-zA-Z0-9_-]{1,100}$/.test(item.id),
    ) &&
    new Set(items.map((item) => (item as Record<string, unknown>).id)).size ===
      items.length;

  const pilgrimageValid =
    Array.isArray(value.pilgrimage) &&
    value.pilgrimage.every(
      (item) =>
        hasStrings(item, ["name"]) &&
        typeof item.completed === "number" &&
        Number.isInteger(item.completed) &&
        item.completed >= 0 &&
        typeof item.total === "number" &&
        Number.isInteger(item.total) &&
        item.total > 0 &&
        item.completed <= item.total,
    );

  return (
    isValidList(value.stories, arrays[0][1], true) &&
    hasUniqueIds(value.stories) &&
    isValidList(value.destinations, arrays[1][1], true) &&
    hasUniqueIds(value.destinations) &&
    isValidList(value.gallery, arrays[2][1], true) &&
    hasUniqueIds(value.gallery) &&
    isValidList(value.reels, arrays[3][1]) &&
    hasUniqueIds(value.reels) &&
    Array.isArray(value.reels) &&
    value.reels.every(
      (reel) => isRecord(reel) && /^[a-zA-Z0-9_-]{3,100}$/.test(reel.id as string),
    ) &&
    Array.isArray(value.gallery) &&
    value.gallery.every(
      (photo) =>
        isRecord(photo) &&
        ["", "md:col-span-2", "md:col-span-2 md:row-span-2"].includes(
          photo.className as string,
        ),
    ) &&
    pilgrimageValid
  );
}
