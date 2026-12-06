import { copy } from "@/content/copy";

export const RESUME_FILENAME = "Mukul-Chakravarthi-Resume";

/**
 * The resume as Markdown, built from the same content as the PDF.
 */
export function resumeMarkdown() {
  const { site, experience, education, teaching, resume } = copy;
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `${resume.role} · ${resume.portfolio} · ${resume.email}`,
    "",
    `## ${experience.title}`,
  ];
  for (const role of resume.roles) {
    lines.push(
      "",
      `### [${role.org}](${role.href}) — ${role.title}`,
      "",
      `${role.dates} · ${role.location}`,
      "",
      ...role.points.map((p) => (role.points.length > 1 ? `- ${p}` : p)),
    );
  }
  for (const section of [education, { title: teaching.title, entries: resume.teaching }]) {
    lines.push("", `## ${section.title}`);
    for (const entry of section.entries) {
      lines.push("", `### [${entry.org}](${entry.href}) — ${entry.detail}`, "", `${entry.dates} · ${entry.location}`);
    }
  }
  return lines.join("\n") + "\n";
}
