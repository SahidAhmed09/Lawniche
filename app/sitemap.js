import { services } from "../data/services";
import { abs, servicePath } from "../data/seo";
import { site } from "../data/site";

export default function sitemap() {
  const page = (path, priority, changeFrequency = "monthly") => ({ url: abs(path), lastModified: site.updated, changeFrequency, priority });
  return [
    page("/", 1),
    page("/services", 0.9),
    ...services.map((s) => page(servicePath(s.id), 0.8)),
    page("/guwahati", 0.9),
    page("/about", 0.6),
    page("/faq", 0.7),
    page("/contact", 0.5, "yearly"),
  ];
}
