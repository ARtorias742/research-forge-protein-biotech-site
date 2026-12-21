(function () {
  const root = document.documentElement;
  const KEY = "rf-theme";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  const themeBtn = document.getElementById("themeToggle");
  const isDark = () =>
    root.getAttribute("data-theme") === "dark" ||
    (!root.getAttribute("data-theme") && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const syncThemeBtn = () => {
    if (!themeBtn) return;
    themeBtn.setAttribute("aria-pressed", String(isDark()));
    themeBtn.setAttribute("aria-label", isDark() ? "Switch to light theme" : "Switch to dark theme");
  };
  syncThemeBtn();
  themeBtn?.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    syncThemeBtn();
  });

  // Paper list filter / sort / search
  const list = document.getElementById("paper-list");
  if (list) {
    const items = Array.from(list.children);
    const search = document.getElementById("paper-search");
    const topicSel = document.getElementById("paper-topic");
    const sortSel = document.getElementById("paper-sort");
    const count = document.getElementById("paper-count");
    const activeChips = new Set();
    document.querySelectorAll("[data-topic-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const id = chip.dataset.topicChip;
        if (!id) return;
        if (activeChips.has(id)) activeChips.delete(id); else activeChips.add(id);
        chip.classList.toggle("on", activeChips.has(id));
        apply();
      });
    });
    const apply = () => {
      const q = (search?.value || "").trim().toLowerCase();
      const tp = topicSel?.value || "";
      const s = sortSel?.value || "score";
      const sorted = items.slice().sort((a, b) => {
        const da = a.dataset, db = b.dataset;
        if (s === "newest") return (db.published || "").localeCompare(da.published || "");
        if (s === "cited") return Number(db.cited) - Number(da.cited);
        return Number(db.score) - Number(da.score);
      });
      let shown = 0;
      sorted.forEach((el) => {
        const topics = (el.dataset.topics || "").split(" ").filter(Boolean);
        const matchesQ = !q || (el.dataset.search || "").toLowerCase().includes(q);
        const matchesT = (!tp || topics.includes(tp)) && (activeChips.size === 0 || topics.some((t) => activeChips.has(t)));
        el.hidden = !(matchesQ && matchesT);
        if (!el.hidden) {
          shown++;
          el.querySelector(".rank") && (el.querySelector(".rank").textContent = String(shown));
        }
        list.appendChild(el);
      });
      if (count) count.textContent = `${shown} of ${items.length} papers`;
    };
    search?.addEventListener("input", apply);
    topicSel?.addEventListener("change", apply);
    sortSel?.addEventListener("change", apply);
    apply();
  }

  // Command palette search
  const RF_BASE = document.querySelector('meta[name="rf-base"]')?.content || "";
  const dialog = document.getElementById("searchDialog");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("searchResults");
  let index = null;
  let cursor = 0;
  let flat = [];
  const open = async () => {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    input?.focus();
    if (!index) {
      try {
        index = await fetch(`${RF_BASE}/api/v1/search.json`).then((r) => r.json());
        const papers = (index.papers || []).map((p) => ({ kind: "Paper", title: p.title, sub: (p.topics || []).join(", "), url: p.url, hay: `${p.title} ${p.abstract} ${(p.topics || []).join(" ")}` }));
        const topics = (index.topics || []).map((t) => ({ kind: "Topic", title: t.name, sub: "Taxonomy", url: t.url, hay: t.name }));
        const protos = (index.prototypes || []).map((p) => ({ kind: "Prototype", title: p.title, sub: p.status, url: p.url, hay: `${p.title} ${p.status}` }));
        flat = [...papers, ...topics, ...protos];
      } catch (e) {
        results.innerHTML = '<p class="pal-hint">Search index unavailable.</p>';
      }
    }
    render();
  };
  const render = () => {
    if (!results) return;
    const q = (input?.value || "").trim().toLowerCase();
    if (!q) {
      results.innerHTML = '<p class="pal-hint">Type to search papers, topics and prototypes. Press <kbd>Esc</kbd> to close.</p>';
      return;
    }
    const matches = flat.filter((r) => r.hay.toLowerCase().includes(q)).slice(0, 12);
    if (!matches.length) {
      results.innerHTML = '<p class="pal-hint">No matches. Try a title, author or topic keyword.</p>';
      return;
    }
    cursor = Math.min(cursor, matches.length - 1);
    results.innerHTML = matches
      .map((r, i) => `<a class="pal-item${i === cursor ? " sel" : ""}" href="${r.url}"><span class="pal-kind">${r.kind}</span><span class="pal-title">${r.title.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]))}</span><span class="pal-sub">${(r.sub || "").slice(0, 80)}</span></a>`)
      .join("");
  };
  document.getElementById("openSearch")?.addEventListener("click", open);
  document.getElementById("closeSearch")?.addEventListener("click", () => dialog?.close());
  input?.addEventListener("input", () => { cursor = 0; render(); });
  input?.addEventListener("keydown", (e) => {
    const links = Array.from(results?.querySelectorAll(".pal-item") || []);
    if (!links.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); cursor = (cursor + 1) % links.length; render(); }
    if (e.key === "ArrowUp") { e.preventDefault(); cursor = (cursor - 1 + links.length) % links.length; render(); }
    if (e.key === "Enter") { e.preventDefault(); window.location.href = links[cursor].getAttribute("href"); }
  });
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement?.tagName || "")) { e.preventDefault(); open(); }
  });

  // Reveal-on-scroll for cards
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }
})();

// Copy-to-clipboard for implementation code blocks
document.addEventListener("click", (e) => {
  const btn = e.target.closest && e.target.closest("[data-copy]");
  if (!btn) return;
  const box = btn.closest(".codebox");
  const code = box ? box.querySelector("pre.code") : null;
  if (!code) return;
  const text = code.textContent || "";
  const done = () => { const old = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => { btn.textContent = old; }, 1400); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => {});
  else { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (err) {} ta.remove(); }
});
