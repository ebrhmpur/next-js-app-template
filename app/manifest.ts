// app/manifest.ts

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "",
    short_name: "",
    description: "",

    start_url: "/",
    scope: "/",

    display: "standalone",
    display_override: ["standalone"],

    background_color: "",
    theme_color: "",

    icons: [
      {
        src: "",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}