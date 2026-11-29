import type { MetadataRoute } from "next";
import { brand } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${brand.name} ${brand.tagline}`,
    short_name: brand.name,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d0c",
    theme_color: "#0b0d0c",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
