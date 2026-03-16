import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sum-Si-Sum-Ha",
    short_name: "Sum-Si-Sum-Ha",
    description: "Beautiful wheel picker, number draw, and party spinner app",
    start_url: "/th",
    display: "standalone",
    background_color: "#07111f",
    theme_color: "#7c3aed",
    lang: "th",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
