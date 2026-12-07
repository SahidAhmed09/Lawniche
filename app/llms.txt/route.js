import { services } from "../../data/services";
import { guides, about, generalFaqs } from "../../data/content";
import { abs, servicePath } from "../../data/seo";
import { site } from "../../data/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${about.intro}`,
    "",
    about.mission,
    "",
    `Location: ${site.city}, ${site.region}, India. Serves ${site.states.join(", ")} and elsewhere in India.`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${abs(servicePath(s.id))}): ${guides[s.id].answer}`),
    "",
    "## Pages",
    `- [Guwahati and Northeast](${abs("/guwahati")})`,
    `- [About](${abs("/about")})`,
    `- [FAQ](${abs("/faq")})`,
    `- [Contact](${abs("/contact")})`,
    "",
    "## Common questions",
    ...generalFaqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    `Last updated: ${site.updated}. General information only, not professional advice.`,
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
