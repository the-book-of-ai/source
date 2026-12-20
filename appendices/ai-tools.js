// Zero-dependency interactive table for appendices/ai-tools.qmd.
// Reads appendices/ai-tools-data.json (curated tools + live GitHub metadata).
// Filters are reflected in the URL hash so views are shareable:
//   ai-tools.qmd#q=sandbox&category=sandbox&status=active&sort=stars

(() => {
  const root = document.getElementById("ai-tools-app");
  if (!root) return;

  const state = {
    q: "",
    category: "",
    license: "",
    platform: "",
    status: "",
    sort: "tool", // tool | stars | pushed
  };

  const STATUS_ORDER = ["active", "quiet", "prerelease", "unknown", "archived", "missing"];
  let data = null;

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Allow only the inline markdown links the curated notes already use.
  function noteHtml(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>',
    );
  }

  function readHash() {
    const params = new URLSearchParams(location.hash.replace(/^#/, ""));
    for (const key of Object.keys(state)) {
      const v = params.get(key);
      if (v !== null) state[key] = v;
    }
  }

  function writeHash() {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(state)) {
      const isDefault = (key === "sort" && value === "tool") || (key !== "sort" && value === "");
      if (!isDefault) params.set(key, value);
    }
    const hash = params.toString();
    history.replaceState(null, "", hash ? `#${hash}` : location.pathname);
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    const out = data.entries.filter((t) => {
      if (state.category && t.category !== state.category) return false;
      if (state.license && t.license !== state.license) return false;
      if (state.platform && !t.platform.includes(state.platform)) return false;
      if (state.status && t.status !== state.status) return false;
      if (!q) return true;
      const blob = [t.tool, t.category, t.license, t.platform.join(" "), t.strength, t.limitation, t.note]
        .join("\n").toLowerCase();
      return q.split(/\s+/).every((token) => blob.includes(token));
    });
    out.sort((a, b) => {
      switch (state.sort) {
        case "stars":
          return (b.stars ?? -1) - (a.stars ?? -1) || a.tool.localeCompare(b.tool);
        case "pushed":
          return (b.last_push_date || "").localeCompare(a.last_push_date || "") ||
            a.tool.localeCompare(b.tool);
        default:
          return a.tool.localeCompare(b.tool);
      }
    });
    return out;
  }

  function badge(status) {
    const labels = {
      active: "", quiet: "quiet", archived: "archived", missing: "unavailable",
      prerelease: "prerelease", unknown: "",
    };
    const label = labels[status];
    if (!label) return "";
    return `<span class="at-badge at-${status}">${label}</span>`;
  }

  function render() {
    const rows = filtered();
    const tbody = rows.map((t) => {
      const toolCell = t.url
        ? `<a href="${escapeHtml(t.url)}" target="_blank" rel="noopener">${escapeHtml(t.tool)}</a>`
        : escapeHtml(t.tool);
      const stars = t.stars === null ? "—" : t.stars.toLocaleString("en-US");
      const pushed = t.last_push_date ? escapeHtml(t.last_push_date.slice(0, 10)) : "—";
      return `<tr>
        <td>${toolCell} ${badge(t.status)}</td>
        <td>${escapeHtml(t.category)}</td>
        <td>${escapeHtml(t.license)}</td>
        <td>${escapeHtml(t.platform.join(", "))}</td>
        <td class="at-num">${stars}</td>
        <td class="at-num">${pushed}</td>
        <td>${escapeHtml(t.strength)}</td>
        <td>${escapeHtml(t.limitation)}</td>
        <td>${noteHtml(t.note)}</td>
      </tr>`;
    }).join("");

    root.querySelector("#at-count").innerHTML =
      `<strong>${rows.length}</strong> of ${data.entries.length} tools` +
      (data.checked_on ? ` · live metadata checked ${escapeHtml(data.checked_on)}` : "");
    root.querySelector("#at-tbody").innerHTML = rows.length
      ? tbody
      : '<tr><td colspan="9">No matching tools. Try clearing a filter.</td></tr>';
  }

  function renderShell() {
    const licenses = [...new Set(data.entries.map((t) => t.license))].sort();
    const platforms = [...new Set(data.entries.flatMap((t) => t.platform))].sort();
    const statuses = STATUS_ORDER.filter((s) => data.entries.some((t) => t.status === s));

    const options = (values, selected) =>
      values.map((v) => `<option value="${escapeHtml(v)}"${v === selected ? " selected" : ""}>${escapeHtml(v)}</option>`).join("");

    root.innerHTML = `
      <div class="at-controls">
        <div class="at-row">
          <input id="at-q" class="at-input" type="search" value="${escapeHtml(state.q)}"
                 placeholder="Search name, strength, limitation, note…" aria-label="Search tools">
          <select id="at-category" class="at-select" aria-label="Category">
            <option value="">All categories</option>
            ${options(data.categories.map((c) => c.id), state.category)}
          </select>
          <select id="at-license" class="at-select" aria-label="License">
            <option value="">All licenses</option>
            ${options(licenses, state.license)}
          </select>
          <select id="at-platform" class="at-select" aria-label="Platform">
            <option value="">All platforms</option>
            ${options(platforms, state.platform)}
          </select>
          <select id="at-status" class="at-select" aria-label="Status">
            <option value="">All statuses</option>
            ${options(statuses, state.status)}
          </select>
          <select id="at-sort" class="at-select" aria-label="Sort">
            <option value="tool"${state.sort === "tool" ? " selected" : ""}>Sort: Name</option>
            <option value="stars"${state.sort === "stars" ? " selected" : ""}>Sort: Stars</option>
            <option value="pushed"${state.sort === "pushed" ? " selected" : ""}>Sort: Last push</option>
          </select>
          <button type="button" id="at-reset" class="at-btn">Reset</button>
        </div>
      </div>
      <p id="at-count" class="at-count"></p>
      <div class="at-table-wrap">
        <table class="at-table">
          <thead><tr>
            <th>Tool</th><th>Category</th><th>License</th><th>Platform</th>
            <th>Stars</th><th>Last push</th><th>Strength</th><th>Limitation</th><th>Note</th>
          </tr></thead>
          <tbody id="at-tbody"></tbody>
        </table>
      </div>
    `;

    const bind = (id, key, isInput) => {
      const el = root.querySelector(id);
      el.addEventListener(isInput ? "input" : "change", () => {
        state[key] = el.value;
        writeHash();
        render();
      });
    };
    bind("#at-q", "q", true);
    bind("#at-category", "category");
    bind("#at-license", "license");
    bind("#at-platform", "platform");
    bind("#at-status", "status");
    bind("#at-sort", "sort");

    root.querySelector("#at-reset").addEventListener("click", () => {
      Object.assign(state, { q: "", category: "", license: "", platform: "", status: "", sort: "tool" });
      writeHash();
      renderShell();
      render();
    });

    render();
  }

  readHash();
  fetch("ai-tools-data.json")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((payload) => {
      data = payload;
      renderShell();
    })
    .catch((err) => {
      root.innerHTML = `<p class="at-error">Could not load tool data (${escapeHtml(err.message)}).</p>`;
    });
})();
