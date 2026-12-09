const sourcePath = "appendices/ai-sources-directory.qmd";
const outputPath = "appendices/ai-sources-directory.json";
const source = Deno.readTextFileSync(sourcePath).replace(/\r\n/g, "\n");
const frontmatter = source.match(/^---\n([\s\S]*?)\n---\n/);
if (!frontmatter) {
  throw new Error(`Could not find YAML frontmatter in ${sourcePath}`);
}

const metadata: Record<string, string> = {};
for (const line of frontmatter[1].split("\n")) {
  const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
  if (!field) {
    throw new Error(`Unsupported frontmatter field in ${sourcePath}: ${line}`);
  }
  const [, key, rawValue] = field;
  const value = rawValue.trim();
  metadata[key] = value.startsWith('"')
    ? JSON.parse(value)
    : value.startsWith("'")
    ? value.slice(1, -1).replace(/''/g, "'")
    : value;
}

interface SourceEntry {
  name: string;
  url: string;
  description: string;
}

interface SourceSection {
  name: string;
  count: number;
  items: SourceEntry[];
  subsections?: SourceSection[];
}

const sections: SourceSection[] = [];
let currentSection: SourceSection | undefined;
let currentSubsection: SourceSection | undefined;
let entryCount = 0;

for (const line of source.slice(frontmatter[0].length).split("\n")) {
  const heading = line.match(/^(#{2,3})\s+(.+?)\s+\((\d+)\)\s*$/);
  if (heading) {
    const section: SourceSection = {
      name: heading[2],
      count: Number(heading[3]),
      items: [],
    };
    if (heading[1].length === 2) {
      sections.push(section);
      currentSection = section;
      currentSubsection = undefined;
    } else {
      if (!currentSection) {
        throw new Error(`Subsection appears before a section: ${line}`);
      }
      currentSection.subsections ??= [];
      currentSection.subsections.push(section);
      currentSubsection = section;
    }
    continue;
  }

  if (!/^\s*-\s+/.test(line)) continue;
  const entry = line.match(
    /^\s*-\s+\[([^\]]+)\]\((https?:\/\/[^)]+)\)(?::\s*(.*))?$/,
  );
  if (!entry) {
    throw new Error(`Unrecognized source entry in ${sourcePath}: ${line}`);
  }

  const target = currentSubsection ?? currentSection;
  if (!target) {
    throw new Error(`Source entry appears before a section: ${line}`);
  }
  target.items.push({
    name: entry[1].replace(/\\@/g, "@"),
    url: entry[2],
    description: (entry[3] ?? "").replace(/\\@/g, "@"),
  });
  entryCount++;
}

for (const section of sections) {
  const subsectionCount = section.subsections?.reduce(
    (total, subsection) => total + subsection.items.length,
    0,
  ) ?? 0;
  const actualCount = section.items.length + subsectionCount;
  if (actualCount !== section.count) {
    throw new Error(
      `Count mismatch in "${section.name}": expected ${section.count}, got ${actualCount}`,
    );
  }
  for (const subsection of section.subsections ?? []) {
    if (subsection.items.length !== subsection.count) {
      throw new Error(
        `Count mismatch in "${subsection.name}": expected ${subsection.count}, got ${subsection.items.length}`,
      );
    }
  }
}

if (entryCount === 0 || sections.length === 0) {
  throw new Error(`No source entries found in ${sourcePath}`);
}

const output = JSON.stringify({ metadata, sections }, null, 2) + "\n";
let existing: string | undefined;
try {
  existing = Deno.readTextFileSync(outputPath);
} catch (error) {
  if (!(error instanceof Deno.errors.NotFound)) throw error;
}

if (existing === output) {
  console.log(`${outputPath} unchanged (${entryCount} entries)`);
} else {
  Deno.writeTextFileSync(outputPath, output);
  console.log(`Generated ${entryCount} entries in ${outputPath}`);
}
