(function () {
  const list = document.getElementById("paper-list");
  if (list) {
    const items = Array.from(list.children);
    const search = document.getElementById("paper-search");
    const topic = document.getElementById("paper-topic");
    const sort = document.getElementById("paper-sort");
    const count = document.getElementById("paper-count");
    const apply = () => {
      const q = (search.value || "").trim().toLowerCase();
      const tp = topic.value;
      const s = sort.value;
      const sorted = items.slice().sort((a, b) => {
        const da = a.dataset, db = b.dataset;
        if (s === "newest") return (db.published || "").localeCompare(da.published || "");
        if (s === "cited") return Number(db.cited) - Number(da.cited);
        return Number(db.score) - Number(da.score);
      });
      let shown = 0;
      sorted.forEach((el) => {
        const matchesQ = !q || (el.dataset.search || "").toLowerCase().includes(q);
        const matchesT = !tp || (el.dataset.topics || "").split(" ").includes(tp);
        const visible = matchesQ && matchesT;
        el.hidden = !visible;
        if (visible) shown++;
        list.appendChild(el);
      });
      if (count) count.textContent = shown + " of " + items.length + " papers";
    };
    search.addEventListener("input", apply);
    topic.addEventListener("change", apply);
    sort.addEventListener("change", apply);
    apply();
  }
  const root = document.documentElement;
  const saved = null;
  try { if (saved) root.setAttribute("data-theme", saved); } catch (e) {}
})();
