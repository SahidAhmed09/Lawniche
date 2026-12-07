import { site } from "../data/site";

export default function manifest() {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#fcfcfd",
    theme_color: "#062c51",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
