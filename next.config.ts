import type { NextConfig } from "next";

const supabaseImageOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)
  : null;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: supabaseImageOrigin?.protocol === "http:" ? "http" : "https",
        hostname: supabaseImageOrigin?.hostname ?? "**.supabase.co",
        port: supabaseImageOrigin?.port ?? "",
        pathname: "/storage/v1/object/public/site-images/**",
        search: "",
      },
    ],
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
