import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Horton's Garage",
    description: "Precision auto repair & tire service in Indianapolis, IN.",
    start_url: "/",
    display: "standalone",
    background_color: "#04060b",
    theme_color: "#04060b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
