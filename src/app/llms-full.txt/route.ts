import fs from "fs";
import path from "path";

export const dynamic = "force-static";

const LINK = /^- \[(.+?)\]\(\S*?\/docs\/(components|ui|hooks)\/([a-z0-9-]+)\/?\): (.*)$/;

function sourceFiles(kind: string, slug: string) {
  if (kind === "hooks") return [`src/hooks/${slug}.ts`];
  const files = [`src/components/ui/${slug}.tsx`];
  const dir = `src/components/ui/${slug}`;
  if (fs.existsSync(path.join(process.cwd(), dir))) {
    for (const name of fs.readdirSync(path.join(process.cwd(), dir)).sort()) {
      if (/\.tsx?$/.test(name)) files.push(`${dir}/${name}`);
    }
  }
  return files;
}

/** Expands every component and hook listed in public/llms.txt with its source code. */
export async function GET() {
  const index = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  const sections = index.split("\n").flatMap((line) => {
    const match = line.match(LINK);
    if (!match) return [];
    const [, title, kind, slug, description] = match;
    const install = kind === "hooks" ? [] : [`Install: \`npx @alvinahmad/ui add ${slug}\``, ""];
    const sources = sourceFiles(kind, slug).flatMap((file) => [
      `\`${file}\`:`,
      "",
      `\`\`\`${path.extname(file).slice(1)}`,
      fs.readFileSync(path.join(process.cwd(), file), "utf8").trimEnd(),
      "```",
      "",
    ]);
    return [`## ${title}`, "", description, "", ...install, ...sources];
  });

  return new Response(`${index.trimEnd()}\n\n# Source code\n\n${sections.join("\n")}`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
