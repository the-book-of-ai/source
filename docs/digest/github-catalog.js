// Zero-dependency client-side search, filtering, sorting, and inline expansion
// for digest/github-catalog.qmd.
//
// Reads sources/github/dist/github-catalog.json on load (~680 KB), and lazily
// fetches sources/github/dist/github-catalog-search.json (~1.3 MB) on the first
// text search or row expansion.

(() => {
  const root = document.getElementById("github-catalog-app");
  if (!root) return;

  const catalogUrl = root.dataset.catalogUrl;
  const searchUrl = root.dataset.searchUrl;
  const PAGE_SIZE = 50;

  const STOP_WORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "have",
    "in", "into", "is", "it", "its", "of", "on", "or", "that", "the", "their",
    "this", "to", "with",
  ]);

  let catalog = null;
  let searchData = null;
  let searchPromise = null;

  const state = {
    query: "",
    categories: new Set(),
    language: "",
    license: "",
    archived: "all", // all | active | archived
    hasIssue: false,
    includeMissing: false,
    sort: "stars", // stars | pushed | created | name
    page: 1,
    expanded: new Set(),
  };

  function tokenize(text) {
    const matches = String(text || "").toLowerCase().match(/[a-z0-9]+/g);
    if (!matches) return [];
    const out = [];
    for (const t of matches) {
      if (t.length < 2 || STOP_WORDS.has(t)) continue;
      out.push(t);
    }
    return out;
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureSearchData() {
    if (searchData) return Promise.resolve(searchData);
    if (!searchPromise) {
      searchPromise = fetch(searchUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => {
          searchData = data;
          return data;
        });
    }
    return searchPromise;
  }

  function uniqueSortedValues(entries, field) {
    const counts = new Map();
    for (const e of entries) {
      const v = e[field];
      if (!v) continue;
      counts.set(v, (counts.get(v) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }

  function computeSearchScores(query) {
    const tokens = tokenize(query);
    if (tokens.length === 0) return null;
    if (!searchData) return null;

    const index = searchData.index;
    const keys = Object.keys(index);
    let candidateSet = null;

    for (const token of tokens) {
      const matched = new Set();
      if (index[token]) {
        for (const id of index[token]) matched.add(id);
      }
      // Prefix match for partial words (3+ chars).
      if (token.length >= 3) {
        for (const k of keys) {
          if (k !== token && k.startsWith(token)) {
            for (const id of index[k]) matched.add(id);
          }
        }
      }
      if (candidateSet === null) {
        candidateSet = matched;
      } else {
        for (const id of candidateSet) {
          if (!matched.has(id)) candidateSet.delete(id);
        }
      }
      if (candidateSet.size === 0) break;
    }

    const scores = new Map();
    if (!candidateSet) return scores;
    const entries = catalog.entries;
    for (const id of candidateSet) {
      const e = entries[id];
      const nameL = e.full_name.toLowerCase();
      const descL = (e.description || "").toLowerCase();
      let score = 1;
      for (const token of tokens) {
        if (nameL.includes(token)) score += 10;
        if (descL.includes(token)) score += 4;
      }
      scores.set(id, score);
    }
    return scores;
  }

  function getFilteredIndices() {
    const entries = catalog.entries;
    const queryTrimmed = state.query.trim();
    const scores = queryTrimmed && searchData ? computeSearchScores(queryTrimmed) : null;
    const fallbackQuery = queryTrimmed && !searchData ? queryTrimmed.toLowerCase() : null;

    const matched = [];
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      if (!state.includeMissing && e.github_status === "missing") continue;
      if (state.categories.size > 0) {
        let hit = false;
        for (const c of e.category) {
          if (state.categories.has(c)) {
            hit = true;
            break;
          }
        }
        if (!hit) continue;
      }
      if (state.language && e.language !== state.language) continue;
      if (state.license && e.license !== state.license) continue;
      if (state.archived === "active" && e.archived === true) continue;
      if (state.archived === "archived" && e.archived !== true) continue;
      if (state.hasIssue && !e.issue_url) continue;

      if (scores !== null) {
        if (!scores.has(i)) continue;
      } else if (fallbackQuery) {
        const hay = `${e.full_name} ${e.description || ""} ${e.language || ""}`.toLowerCase();
        if (!hay.includes(fallbackQuery)) continue;
      }
      matched.push(i);
    }

    matched.sort((ia, ib) => {
      if (scores) {
        const diff = (scores.get(ib) || 0) - (scores.get(ia) || 0);
        if (diff !== 0) return diff;
      }
      const a = entries[ia];
      const b = entries[ib];
      switch (state.sort) {
        case "pushed": {
          const ap = a.last_push_date || "";
          const bp = b.last_push_date || "";
          if (bp !== ap) return bp.localeCompare(ap);
          return b.stars - a.stars;
        }
        case "created": {
          const ac = a.repo_creation_date || "";
          const bc = b.repo_creation_date || "";
          if (bc !== ac) return bc.localeCompare(ac);
          return b.stars - a.stars;
        }
        case "name":
          return a.full_name.toLowerCase().localeCompare(b.full_name.toLowerCase());
        case "stars":
        default:
          if (b.stars !== a.stars) return b.stars - a.stars;
          return a.full_name.toLowerCase().localeCompare(b.full_name.toLowerCase());
      }
    });

    return matched;
  }

  function renderDetails(idx) {
    if (!searchData) {
      return '<div class="gc-detail">Loading summary…</div>';
    }
    const e = catalog.entries[idx];
    const p = searchData.prose[idx];
    const extras = [];
    if (p.stars_at_found !== e.stars) {
      extras.push(`<span><strong>Stars when found:</strong> ${p.stars_at_found.toLocaleString("en-US")}</span>`);
    }
    if (typeof e.forks === "number") {
      extras.push(`<span><strong>Forks:</strong> ${e.forks.toLocaleString("en-US")}</span>`);
    }
    if (e.date_found) {
      extras.push(`<span><strong>Date found:</strong> ${escapeHtml(e.date_found)}</span>`);
    }
    if (p.homepage) {
      extras.push(`<span><strong>Homepage:</strong> <a href="${escapeHtml(p.homepage)}" target="_blank" rel="noopener">${escapeHtml(p.homepage)}</a></span>`);
    }
    if (e.issue_url) {
      extras.push(`<span><strong>Issue:</strong> <a href="${escapeHtml(e.issue_url)}" target="_blank" rel="noopener">${escapeHtml(e.issue_url)}</a></span>`);
    }
    if (p.source_post_url) {
      extras.push(`<span><strong>Source post:</strong> <a href="${escapeHtml(p.source_post_url)}" target="_blank" rel="noopener">${escapeHtml(p.source_post_url)}</a></span>`);
    }
    if (e.topics && e.topics.length > 0) {
      extras.push(`<span><strong>Topics:</strong> ${escapeHtml(e.topics.join(", "))}</span>`);
    }
    return `
      <div class="gc-detail">
        ${extras.length ? `<div class="gc-detail-meta">${extras.join("")}</div>` : ""}
        <p><strong>Summary:</strong> ${escapeHtml(p.summary)}</p>
        <p><strong>Novel:</strong> ${escapeHtml(p.novel)}</p>
        <p><strong>Strength:</strong> ${escapeHtml(p.strength)}</p>
      </div>
    `;
  }

  function renderResults() {
    const listEl = root.querySelector("#gc-results");
    const statusEl = root.querySelector("#gc-status");
    const pagerEl = root.querySelector("#gc-pager");
    if (!listEl || !statusEl || !pagerEl) return;

    const matched = getFilteredIndices();
    const total = matched.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = matched.slice(start, start + PAGE_SIZE);

    statusEl.textContent =
      total === 0
        ? "No matching repositories."
        : `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, total)} of ${total.toLocaleString("en-US")} repositories`;

    if (slice.length === 0) {
      listEl.innerHTML = '<p class="gc-empty">Try clearing a filter or broadening your search.</p>';
      pagerEl.innerHTML = "";
      return;
    }

    const html = slice.map((idx) => {
      const e = catalog.entries[idx];
      const isOpen = state.expanded.has(idx);
      const badges = [];
      if (e.archived) badges.push('<span class="gc-badge gc-badge-warn">archived</span>');
      if (e.github_status === "missing") badges.push('<span class="gc-badge gc-badge-err">unavailable</span>');
      if (e.issue_url) badges.push('<span class="gc-badge gc-badge-info">issue</span>');

      const cats = e.category
        .map((c) => `<span class="gc-tag">${escapeHtml(c)}</span>`)
        .join("");

      const metaBits = [
        `★ ${e.stars.toLocaleString("en-US")}`,
        e.language ? escapeHtml(e.language) : null,
        e.license ? escapeHtml(e.license) : null,
        e.last_push_date ? `pushed ${escapeHtml(e.last_push_date)}` : null,
        e.repo_creation_date ? `created ${escapeHtml(e.repo_creation_date)}` : null,
      ].filter(Boolean).join(" · ");

      return `
        <article class="gc-card${isOpen ? " is-open" : ""}" data-idx="${idx}">
          <div class="gc-card-head">
            <div class="gc-card-title">
              <a href="${escapeHtml(e.url)}" target="_blank" rel="noopener">${escapeHtml(e.full_name)}</a>
              ${badges.join("")}
            </div>
            <button type="button" class="gc-toggle" data-toggle="${idx}" aria-expanded="${isOpen}">
              ${isOpen ? "Hide details" : "Details"}
            </button>
          </div>
          ${e.description ? `<p class="gc-desc">${escapeHtml(e.description)}</p>` : ""}
          <div class="gc-meta">${metaBits}</div>
          <div class="gc-tags">${cats}</div>
          ${isOpen ? renderDetails(idx) : ""}
        </article>
      `;
    }).join("");

    listEl.innerHTML = html;

    if (totalPages > 1) {
      pagerEl.innerHTML = `
        <button type="button" class="gc-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>← Prev</button>
        <span class="gc-page-info">Page ${state.page} of ${totalPages}</span>
        <button type="button" class="gc-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>Next →</button>
      `;
    } else {
      pagerEl.innerHTML = "";
    }
  }

  function renderShell() {
    const languages = uniqueSortedValues(catalog.entries, "language");
    const licenses = uniqueSortedValues(catalog.entries, "license");

    const catPills = catalog.categories
      .filter((c) => c.count > 0)
      .map(
        (c) =>
          `<button type="button" class="gc-pill" data-cat="${escapeHtml(c.id)}" title="${escapeHtml(c.description)}">` +
          `${escapeHtml(c.id)} <span class="gc-pill-count">${c.count}</span></button>`,
      )
      .join("");

    const langOpts = languages
      .map(([v, n]) => `<option value="${escapeHtml(v)}">${escapeHtml(v)} (${n})</option>`)
      .join("");

    const licOpts = licenses
      .map(([v, n]) => `<option value="${escapeHtml(v)}">${escapeHtml(v)} (${n})</option>`)
      .join("");

    root.innerHTML = `
      <div class="gc-controls">
        <div class="gc-row">
          <input id="gc-search" class="gc-input" type="search"
                 placeholder="Search name, description, summary, novel, strength, topics…"
                 aria-label="Search repositories">
          <select id="gc-sort" class="gc-select" aria-label="Sort by">
            <option value="stars">Sort: Stars</option>
            <option value="pushed">Sort: Last pushed</option>
            <option value="created">Sort: Created date</option>
            <option value="name">Sort: Name (A–Z)</option>
          </select>
          <button type="button" id="gc-reset" class="gc-btn">Reset</button>
        </div>
        <div class="gc-row gc-facets">
          <select id="gc-language" class="gc-select" aria-label="Filter by language">
            <option value="">All languages</option>
            ${langOpts}
          </select>
          <select id="gc-license" class="gc-select" aria-label="Filter by license">
            <option value="">All licenses</option>
            ${licOpts}
          </select>
          <select id="gc-archived" class="gc-select" aria-label="Archive status">
            <option value="all">Active &amp; archived</option>
            <option value="active">Active only</option>
            <option value="archived">Archived only</option>
          </select>
          <label class="gc-check">
            <input type="checkbox" id="gc-has-issue"> Has tracking issue
          </label>
          <label class="gc-check">
            <input type="checkbox" id="gc-include-missing"> Show unavailable
          </label>
        </div>
        <div class="gc-pills" role="group" aria-label="Filter by category">
          ${catPills}
        </div>
      </div>
      <div id="gc-status" class="gc-status"></div>
      <div id="gc-results" class="gc-results"></div>
      <div id="gc-pager" class="gc-pager"></div>
    `;

    const searchInput = root.querySelector("#gc-search");
    let searchTimer = null;
    searchInput.addEventListener("input", () => {
      state.query = searchInput.value;
      state.page = 1;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        if (state.query.trim() && !searchData) {
          ensureSearchData().then(() => renderResults());
        }
        renderResults();
      }, 120);
    });

    root.querySelector("#gc-sort").addEventListener("change", (ev) => {
      state.sort = ev.target.value;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-language").addEventListener("change", (ev) => {
      state.language = ev.target.value;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-license").addEventListener("change", (ev) => {
      state.license = ev.target.value;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-archived").addEventListener("change", (ev) => {
      state.archived = ev.target.value;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-has-issue").addEventListener("change", (ev) => {
      state.hasIssue = ev.target.checked;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-include-missing").addEventListener("change", (ev) => {
      state.includeMissing = ev.target.checked;
      state.page = 1;
      renderResults();
    });

    root.querySelector("#gc-reset").addEventListener("click", () => {
      state.query = "";
      state.categories.clear();
      state.language = "";
      state.license = "";
      state.archived = "all";
      state.hasIssue = false;
      state.includeMissing = false;
      state.sort = "stars";
      state.page = 1;
      state.expanded.clear();
      searchInput.value = "";
      root.querySelector("#gc-sort").value = "stars";
      root.querySelector("#gc-language").value = "";
      root.querySelector("#gc-license").value = "";
      root.querySelector("#gc-archived").value = "all";
      root.querySelector("#gc-has-issue").checked = false;
      root.querySelector("#gc-include-missing").checked = false;
      for (const pill of root.querySelectorAll(".gc-pill")) {
        pill.classList.remove("is-active");
        pill.setAttribute("aria-pressed", "false");
      }
      renderResults();
    });

    root.addEventListener("click", (ev) => {
      const pill = ev.target.closest(".gc-pill");
      if (pill) {
        const cat = pill.dataset.cat;
        if (state.categories.has(cat)) {
          state.categories.delete(cat);
          pill.classList.remove("is-active");
          pill.setAttribute("aria-pressed", "false");
        } else {
          state.categories.add(cat);
          pill.classList.add("is-active");
          pill.setAttribute("aria-pressed", "true");
        }
        state.page = 1;
        renderResults();
        return;
      }

      const toggle = ev.target.closest("[data-toggle]");
      if (toggle) {
        const idx = Number(toggle.dataset.toggle);
        if (state.expanded.has(idx)) {
          state.expanded.delete(idx);
          renderResults();
        } else {
          state.expanded.add(idx);
          renderResults();
          if (!searchData) {
            ensureSearchData().then(() => renderResults());
          }
        }
        return;
      }

      const pageBtn = ev.target.closest("[data-page]");
      if (pageBtn && !pageBtn.disabled) {
        state.page = Number(pageBtn.dataset.page);
        renderResults();
        root.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    renderResults();
  }

  fetch(catalogUrl)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      catalog = data;
      renderShell();
    })
    .catch((err) => {
      root.innerHTML = `<p class="gc-error">Could not load catalog data (${escapeHtml(err.message)}).</p>`;
    });
})();
