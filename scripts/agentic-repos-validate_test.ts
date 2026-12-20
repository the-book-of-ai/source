import {
  categoriesPath,
  type Category,
  type Entry,
  FIELDS,
  formatIndex,
  indexPath,
  isValidDate,
  isValidLicense,
  normalizeIndex,
  validateCategories,
  validateIndex,
} from "./agentic-repos-validate.ts";

const categories: Category[] = [
  { id: "agent-tools", description: "Tools." },
  { id: "mcp-protocols", description: "MCP.", aliases: ["mcp & protocols"] },
  { id: "miscellaneous", description: "Fallback.", aliases: ["misc"] },
];

function entry(overrides: Entry = {}): Entry {
  return {
    full_name: "owner/repo",
    url: "https://github.com/owner/repo",
    description: "A repository.",
    category: ["agent-tools"],
    stars: 3,
    language: "TypeScript",
    license: "MIT",
    date_found: "2026-12-01",
    source_post_url: "https://x.com/someone/status/1",
    source_note: "",
    summary: "Does a thing.",
    novel: "Nothing new.",
    strength: "Small.",
    issue_url: "https://github.com/the-book-of-ai/source/issues/1",
    issue_note: "",
    repo_creation_date: "2026-11-01",
    labels: ["repository"],
    ...overrides,
  };
}

const today = new Date("2026-12-19T12:00:00Z");

function errorsFor(entries: unknown): string[] {
  return validateIndex(entries, categories, today).errors;
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function assertErrorMatching(entries: unknown, pattern: RegExp) {
  const errors = errorsFor(entries);
  assert(errors.some((error) => pattern.test(error)), `Expected ${pattern} in ${JSON.stringify(errors)}`);
}

Deno.test("a well-formed entry has no errors or warnings", () => {
  const report = validateIndex([entry()], categories, today);
  assert(report.errors.length === 0 && report.warnings.length === 0, JSON.stringify(report));
});

Deno.test("nullable fields accept null", () => {
  const errors = errorsFor([entry({
    description: null,
    language: null,
    license: null,
    source_post_url: null,
    issue_url: null,
    repo_creation_date: null,
  })]);
  assert(errors.length === 0, JSON.stringify(errors));
});

Deno.test("identity: duplicates (case-insensitive) and url mismatches fail", () => {
  assertErrorMatching([entry(), entry({ full_name: "Owner/Repo", url: "https://github.com/Owner/Repo" })], /duplicate/);
  assertErrorMatching([entry({ url: "https://github.com/other/repo" })], /url must be/);
  assert(errorsFor([entry({ url: "https://github.com/OWNER/repo" })]).length === 0, "url case should not matter");
  assertErrorMatching([entry({ full_name: "not-a-repo", url: "https://github.com/not-a-repo" })], /owner\/repo/);
});

Deno.test("missing, unknown, and out-of-order fields fail", () => {
  const { labels: _labels, ...withoutLabels } = entry();
  assertErrorMatching([withoutLabels], /missing labels \(run with --fix\)/);
  assertErrorMatching([entry({ extra: 1 })], /unknown field\(s\) extra/);
  const reordered = Object.fromEntries(Object.entries(entry()).reverse());
  assertErrorMatching([reordered], /canonical order/);
});

Deno.test("categories: aliases point at --fix, unknown ids fail, empty only warns", () => {
  assertErrorMatching([entry({ category: ["mcp & protocols"] })], /renamed to "mcp-protocols"/);
  assertErrorMatching([entry({ category: ["made-up"] })], /unknown category/);
  assertErrorMatching([entry({ category: ["agent-tools", "agent-tools"] })], /listed twice/);
  const report = validateIndex([entry({ category: [] })], categories, today);
  assert(report.errors.length === 0 && report.warnings.some((w) => /no category/.test(w)), JSON.stringify(report));
});

Deno.test("empty strings must be null", () => {
  for (const field of ["description", "language", "source_post_url", "issue_url", "repo_creation_date"]) {
    assertErrorMatching([entry({ [field]: "" })], new RegExp(`empty ${field} must be null`));
  }
});

Deno.test("dates: invalid, future, and creation-after-found", () => {
  assert(isValidDate("2026-02-28") && !isValidDate("2026-02-30") && !isValidDate("2026-2-1"), "date parsing");
  assertErrorMatching([entry({ date_found: "2026-02-30" })], /date_found/);
  assertErrorMatching([entry({ date_found: "2027-01-01" })], /in the future/);
  const report = validateIndex([entry({ repo_creation_date: "2026-12-05" })], categories, today);
  assert(report.warnings.some((w) => /after date_found/.test(w)), JSON.stringify(report));
});

Deno.test("licenses: SPDX expressions, NOASSERTION, null", () => {
  for (const ok of [null, "MIT", "Apache-2.0", "NOASSERTION", "CC0-1.0 OR LicenseRef-OWFa-1.0", "(MIT AND BSD-3-Clause)", "GPL-2.0-only WITH Classpath-exception-2.0"]) {
    assert(isValidLicense(ok), `expected valid: ${ok}`);
  }
  for (const bad of ["", "Other", "none", "None detected", "MIT or Apache", "MIT OR", "(MIT", " MIT", 42]) {
    assert(!isValidLicense(bad), `expected invalid: ${bad}`);
  }
});

Deno.test("prose and stars are required", () => {
  assertErrorMatching([entry({ summary: "  " })], /summary is required/);
  assertErrorMatching([entry({ stars: -1 })], /stars/);
  assertErrorMatching([entry({ stars: "12" })], /stars/);
  assertErrorMatching([entry({ issue_url: "https://github.com/other/repo/issues/1" })], /issue_url/);
  assertErrorMatching([entry({ labels: ["a", "a"] })], /labels contain duplicates/);
});

Deno.test("normalizeIndex fixes everything it flags as fixable", () => {
  const { source_note: _note, issue_note: _issueNote, labels: _labels, ...partial } = entry();
  const broken = [
    Object.fromEntries(Object.entries({
      ...partial,
      description: "",
      license: "Other (NOASSERTION)",
      category: ["mcp & protocols", "mcp-protocols"],
    }).reverse()),
    entry({ full_name: "owner/two", url: "https://github.com/owner/two", license: "None detected", issue_url: "" }),
  ];
  const fixed = normalizeIndex(broken, categories);
  const report = validateIndex(fixed, categories, today);
  assert(report.errors.length === 0, JSON.stringify(report.errors));
  assert(Object.keys(fixed[0]).join() === FIELDS.join(), "canonical order");
  assert(fixed[0].description === null && fixed[0].license === "NOASSERTION", "nulls and licence");
  assert(JSON.stringify(fixed[0].category) === '["mcp-protocols"]', "alias mapped and deduped");
  assert(fixed[1].license === null && fixed[1].issue_url === null, "second entry fixed");
  assert(JSON.stringify(normalizeIndex(fixed, categories)) === JSON.stringify(fixed), "idempotent");
});

Deno.test("normalizeIndex preserves curated prose and applies the miscellaneous fallback", () => {
  const fixed = normalizeIndex([entry({ summary: "", category: [] })], categories);
  assert(fixed[0].summary === "", "curated prose untouched");
  assert(JSON.stringify(fixed[0].category) === '["miscellaneous"]', "empty category becomes miscellaneous");
});

Deno.test("category file validation", () => {
  assert(validateCategories(categories).errors.length === 0, "fixture is valid");
  assert(validateCategories([{ id: "Has Spaces", description: "x" }]).errors.length === 1, "slug enforced");
  assert(
    validateCategories([{ id: "a", description: "x" }, { id: "b", description: "y", aliases: ["a"] }]).errors.length === 1,
    "alias clash detected",
  );
});

Deno.test("repository data: index and categories are valid and canonically formatted", () => {
  const repoCategories = JSON.parse(Deno.readTextFileSync(categoriesPath)) as Category[];
  const categoryErrors = validateCategories(repoCategories).errors;
  assert(categoryErrors.length === 0, categoryErrors.join("\n"));
  const text = Deno.readTextFileSync(indexPath);
  const entries = JSON.parse(text);
  const errors = validateIndex(entries, repoCategories).errors;
  assert(errors.length === 0, errors.slice(0, 20).join("\n"));
  assert(text === formatIndex(entries), "index is not canonically formatted; run with --fix");
});

Deno.test("schema stays in sync with the validator and the category list", () => {
  const schema = JSON.parse(Deno.readTextFileSync("sources/github/agentic-repos-index.schema.json"));
  const item = schema.items;
  assert(JSON.stringify(item.required) === JSON.stringify(FIELDS), "schema.required must match FIELDS");
  assert(JSON.stringify(Object.keys(item.properties)) === JSON.stringify(FIELDS), "schema.properties must match FIELDS");
  const repoCategories = JSON.parse(Deno.readTextFileSync(categoriesPath)) as Category[];
  const ids = repoCategories.map((category) => category.id);
  assert(
    JSON.stringify(item.properties.category.items.enum) === JSON.stringify(ids),
    "schema category enum must match agentic-repos-categories.json (same order)",
  );
  const template = JSON.parse(Deno.readTextFileSync("sources/github/agentic-repos-index.template.json"));
  assert(JSON.stringify(Object.keys(template[0])) === JSON.stringify(FIELDS), "template must use canonical fields");
});
