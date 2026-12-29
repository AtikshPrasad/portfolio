import { cases, me, resume } from "@/lib/content";
import { site } from "@/lib/seo";

export const dynamic = "force-static";

// A plain-text summary for AI tools that ask for one. Google ignores it; it costs nothing because it is built from the same content as the pages.
export function GET() {
  return new Response(`# ${me.name}

> ${me.role}. Computer Science student at ${resume.education.school} (${resume.education.when}). ${me.status}.

## Projects
${cases.map((c) => `- [${c.name}](${site}/work/${c.slug}): ${c.line}. Built with ${c.stack.join(", ")}.${c.status ? ` ${c.status}.` : ""}`).join("\n")}

## More
- [CV](${site}/resume): experience, projects, skills and education
- Email: ${me.email}
- GitHub: https://github.com/AtikshPrasad
- LinkedIn: https://www.linkedin.com/in/atiksh-prasad
`);
}
