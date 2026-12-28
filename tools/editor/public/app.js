const state = { data: null, view: "inventory", filter: "all", selected: null, history: [], change: null, programDraft: null };
const app = document.getElementById("app");
const statusEl = document.getElementById("status");

document.querySelectorAll(".tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    state.selected = null;
    state.programDraft = null;
    document.querySelectorAll(".tabs button").forEach((item) => {
      item.toggleAttribute("aria-current", item === btn);
      if (item === btn) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    render();
  });
});

async function load() {
  const res = await fetch("/api/state");
  state.data = await res.json();
  render();
}

function setStatus(text) {
  statusEl.hidden = !text;
  statusEl.textContent = text || "";
}

function render() {
  if (!state.data) return;
  if (state.view === "inventory") renderInventory();
  if (state.view === "pages") renderPages();
  if (state.view === "programs") renderPrograms();
  if (state.view === "history") renderHistory();
  if (state.change && state.view !== "history") showChange(state.change);
}

function renderInventory() {
  const filters = [
    ["all", "All"],
    ["published", "Published"],
    ["working", "Working"],
    ["missing abstract", "Missing abstract"],
    ["templated abstract", "Templated abstract"],
    ["missing plain language", "Missing plain language"],
    ["unconfirmed program", "Unconfirmed program"],
    ["pdf private", "Private PDF"],
    ["missing file", "Missing file"]
  ];
  const rows = state.data.inventory.filter((paper) => {
    if (state.filter === "all") return true;
    if (state.filter === "published" || state.filter === "working") return paper.kind === state.filter;
    return (paper.flags || []).includes(state.filter);
  });
  if (state.selected) {
    app.innerHTML = `
      <div class="paper-bar">
        <button type="button" class="ghost" id="back-to-list">All papers</button>
        <div>
          <strong>${escapeHtml(state.selected.title)}</strong>
          <p class="note">${escapeHtml(state.selected.kind === "published" ? state.selected.year : state.selected.status)} · ${escapeHtml(state.data.programs[state.selected.program] || state.selected.program || "No program")}</p>
        </div>
      </div>
      <div id="editor">${paperForm(state.selected)}</div>`;
    document.getElementById("back-to-list").addEventListener("click", () => {
      state.selected = null;
      render();
    });
    bindPaperForm();
    return;
  }
  app.innerHTML = `
    <div class="filters">
      ${filters.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${state.filter === id}">${label}</button>`).join("")}
    </div>
    <p class="note">${rows.length} papers</p>
    <table>
      <thead><tr><th>Paper</th><th>Status</th><th>Program</th><th>Flags</th></tr></thead>
      <tbody>
        ${rows.map((paper) => `
          <tr data-id="${paper.id}" data-kind="${paper.kind}">
            <td>${escapeHtml(paper.title)}</td>
            <td>${escapeHtml(paper.kind === "published" ? paper.year : paper.status)}</td>
            <td>${escapeHtml(state.data.programs[paper.program] || paper.program || "—")}</td>
            <td class="flags">${escapeHtml((paper.flags || []).join(", "))}</td>
          </tr>`).join("")}
      </tbody>
    </table>`;
  app.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => { state.filter = btn.dataset.filter; render(); });
  });
  app.querySelectorAll("tbody tr").forEach((row) => {
    row.addEventListener("click", () => {
      state.selected = state.data.inventory.find((paper) => paper.id === row.dataset.id && paper.kind === row.dataset.kind);
      render();
    });
  });
}

function plainBlock(paper) {
  const plain = paper.plain || {};
  const question = paper.kind === "published" ? `<h3>Reader question</h3>${field("Question", "question", plain.question || "")}` : "";
  return `${question}
    <h3>Plain language</h3>
    ${field("About heading", "about_heading", plain.about_heading || "")}
    ${area("About, one paragraph per block", "about", paragraphsText(plain.about))}
    ${field("Results heading", "results_heading", plain.results_heading || "")}
    ${area("Results", "results", paragraphsText(plain.results))}
    ${field("Conducted heading", "conducted_heading", plain.conducted_heading || "")}
    ${area(conductedLabel(plain.conducted), "conducted", conductedText(plain.conducted))}
    ${area("Conducted note", "conducted_note", plain.conducted_note || "")}
    ${field("Figure reference", "figure", plain.figure || "")}
    ${area("Related papers, one slug per line", "related", (plain.related || []).join("\n"))}
    ${area("Epigraph", "epigraph", plain.epigraph || "")}
    ${field("Epigraph source", "epigraph_source", plain.epigraph_source || "")}
    ${area("Try it", "try_it", plain.try_it || "")}`;
}

function paragraphsText(value) {
  if (Array.isArray(value)) return value.join("\n\n");
  return value || "";
}

function conductedLabel(conducted) {
  return conducted && conducted[0] && typeof conducted[0] === "object"
    ? "Conducted steps, one per line as Title | text"
    : "Conducted, one paragraph per block";
}

function conductedText(conducted) {
  if (!conducted || !conducted.length) return "";
  if (typeof conducted[0] === "object") return conducted.map((step) => `${step.title || ""} | ${step.text || ""}`).join("\n");
  return conducted.join("\n\n");
}

function plainPayload(data, paper) {
  const current = paper.plain || {};
  const payload = {
    epigraph: data.epigraph,
    epigraph_source: data.epigraph_source,
    about_heading: data.about_heading,
    results_heading: data.results_heading,
    conducted_heading: data.conducted_heading,
    about: splitBlocks(data.about),
    results: parseResults(data.results, current.results),
    conducted: parseConducted(data.conducted, current.conducted),
    conducted_note: data.conducted_note,
    figure: data.figure,
    related: (data.related || "").split(/[\n,]/).map((item) => item.trim()).filter(Boolean),
    try_it: data.try_it
  };
  if (paper.kind === "published") payload.question = data.question;
  return payload;
}

function splitBlocks(value) {
  return (value || "").split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
}

function parseResults(value, current) {
  const parts = splitBlocks(value);
  if (Array.isArray(current) || parts.length > 1) return parts;
  return parts[0] || "";
}

function parseConducted(value, current) {
  if (current && current[0] && typeof current[0] === "object") {
    return (value || "").split("\n").map((line) => line.trim()).filter(Boolean).map((line) => {
      const pipe = line.indexOf("|");
      if (pipe === -1) return { title: line, text: "" };
      return { title: line.slice(0, pipe).trim(), text: line.slice(pipe + 1).trim() };
    });
  }
  return splitBlocks(value);
}

function paperForm(paper) {
  const programs = Object.entries(state.data.programs).map(([id, title]) => `<option value="${id}" ${paper.program === id ? "selected" : ""}>${title}</option>`).join("");
  if (paper.kind === "published") {
    return `<form class="panel" id="paper-form">
      <h2>${escapeHtml(paper.title)}</h2>
      <p class="note">${escapeHtml(paper.key)} · ${escapeHtml(paper.authors)}</p>
      ${field("Title", "title", paper.title)}
      ${field("Short title", "short_title", paper.short_title)}
      ${area("Abstract", "abstract", paper.abstract)}
      ${field("Publisher URL", "publisher_url", paper.publisher_url)}
      ${field("PDF path", "pdf", paper.pdf)}
      <div class="row">
        <label><span>Program</span><select name="program">${programs}</select></label>
        <label><span>Secondary program</span><select name="secondary"><option value="">None</option>${programs}</select></label>
      </div>
      ${field("Tags, comma separated", "tags", (paper.tags || []).join(", "))}
      <label><span><input type="checkbox" name="inferred" ${paper.inferred ? "checked" : ""}> Program still needs confirmation</span></label>
      ${plainBlock(paper)}
      <div class="actions"><button class="save" type="submit">Save paper</button></div>
    </form>`;
  }
  return `<form class="panel" id="paper-form">
    <h2>${escapeHtml(paper.title)}</h2>
    <p class="note">${escapeHtml(paper.slug)}${paper.file ? " · " + escapeHtml(paper.file) : " · no manuscript file yet"}</p>
    ${field("Title", "title", paper.title)}
    ${field("Short title", "short_title", paper.short_title)}
    ${field("Question", "question", paper.question)}
    ${area("Short summary", "summary", paper.summary)}
    ${field("With", "with", paper.with)}
    <div class="row">
      <label><span>Status</span><input name="status" value="${escapeAttr(paper.status)}"></label>
      <label><span>Program</span><select name="program">${programs}</select></label>
    </div>
    ${area("Abstract", "abstract", paper.abstract)}
    ${field("PDF path", "pdf", paper.pdf)}
    <label><span><input type="checkbox" name="pdf_public" ${paper.pdf_public ? "checked" : ""}> PDF may be public</span></label>
    ${plainBlock(paper)}
    <div class="actions"><button class="save" type="submit">Save paper</button></div>
  </form>`;
}

function bindPaperForm() {
  const form = document.getElementById("paper-form");
  if (!form || !state.selected) return;
  const paper = state.selected;
  if (paper.kind === "published") form.secondary.value = paper.secondary || "";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    let payload;
    let url;
    if (paper.kind === "published") {
      payload = {
        title: data.title,
        short_title: data.short_title,
        abstract: data.abstract,
        publisher_url: data.publisher_url,
        pdf: data.pdf,
        program: data.program,
        secondary: data.secondary,
        tags: data.tags.split(",").map((item) => item.trim()).filter(Boolean),
        inferred: form.inferred.checked,
        plain: plainPayload(data, paper)
      };
      url = `/api/published/${encodeURIComponent(paper.key)}`;
    } else {
      payload = {
        title: data.title,
        short_title: data.short_title,
        question: data.question,
        summary: data.summary,
        with: data.with,
        status: data.status,
        program: data.program,
        abstract: data.abstract,
        pdf: data.pdf,
        pdf_public: form.pdf_public.checked,
        plain: plainPayload(data, paper)
      };
      url = `/api/working/${encodeURIComponent(paper.slug)}`;
    }
    await save(url, payload);
    state.selected = state.data.inventory.find((item) => item.id === paper.id && item.kind === paper.kind);
    render();
  });
}

function renderPages() {
  const pages = [
    ["home", "Home"],
    ["bio", "Bio"],
    ["research", "Research"],
    ["publications", "Publications"],
    ["working", "Work in progress"],
    ["writing", "Writing"]
  ];
  const current = state.selected || "home";
  app.innerHTML = `<div class="layout">
    <div class="list">${pages.map(([id, label]) => `<button type="button" data-page="${id}">${label}</button>`).join("")}</div>
    <div>${pageForm(current, state.data.pages[current])}</div>
  </div>`;
  app.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => { state.selected = btn.dataset.page; render(); });
  });
  bindPageForm(current);
}

function pageForm(name, page) {
  if (name === "home") {
    return `<form class="panel" id="page-form">${field("Headline", "headline", page.headline)}${area("Lede", "lede", page.lede)}<div class="actions"><button class="save" type="submit">Save page</button></div></form>`;
  }
  if (name === "bio") {
    return `<form class="panel" id="page-form">${area("Lede", "lede", page.lede)}${area("Paragraphs, one per line", "paragraphs", page.paragraphs.join("\n\n"))}${area("Appointments", "appointments", page.appointments)}${area("Education", "education", page.education)}${area("Editorial", "editorial", page.editorial)}<div class="actions"><button class="save" type="submit">Save page</button></div></form>`;
  }
  if (name === "research") {
    return `<form class="panel" id="page-form">${area("Lede", "lede", page.lede)}<div class="actions"><button class="save" type="submit">Save page</button></div></form>`;
  }
  if (name === "publications") {
    return `<div class="panel"><p class="note">The publications page has no lede. The title links are Explore my research themes and See my work in progress.</p></div>`;
  }
  if (name === "working") {
    return `<form class="panel" id="page-form">${area("Lede", "lede", page.lede)}${area("Why this direction, one paragraph per line", "why", page.why.join("\n\n"))}${area("Where it's going, one paragraph per line", "going", page.going.join("\n\n"))}<div class="actions"><button class="save" type="submit">Save page</button></div></form>`;
  }
  return `<form class="panel" id="page-form">${area("Lede", "lede", page.lede)}${field("Title", "title", page.title)}${field("Tagline", "tagline", page.tagline)}${page.essays.map((essay, index) => `<h3>Essay ${index + 1}</h3>${field("Title", `essay_title_${index}`, essay.title)}${field("Subtitle", `essay_sub_${index}`, essay.sub)}${field("Date", `essay_date_${index}`, essay.date)}${field("URL", `essay_url_${index}`, essay.url)}`).join("")}<div class="actions"><button class="save" type="submit">Save page</button></div></form>`;
}

function bindPageForm(name) {
  const form = document.getElementById("page-form");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    let payload = data;
    if (name === "bio") payload.paragraphs = data.paragraphs.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
    if (name === "working") {
      payload.why = data.why.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
      payload.going = data.going.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean);
    }
    if (name === "writing") {
      payload.essays = state.data.pages.writing.essays.map((essay, index) => ({
        ...essay,
        title: data[`essay_title_${index}`],
        sub: data[`essay_sub_${index}`],
        date: data[`essay_date_${index}`],
        url: data[`essay_url_${index}`]
      }));
    }
    await save(`/api/page/${name}`, payload);
    render();
  });
}

function renderPrograms() {
  const current = state.selected || state.data.program_pages[0];
  const draft = programDraft(current);
  app.innerHTML = `<div class="layout">
    <div class="list">${state.data.program_pages.map((program) => `<button type="button" data-program="${program.id}">${escapeHtml(program.title)}</button>`).join("")}</div>
    <form class="panel" id="program-form">
      <h2>${escapeHtml(current.title)}</h2>
      <p class="note">${escapeHtml(current.area)}</p>
      ${area("Question", "question", draft.question)}
      ${area("Take", "take", draft.take)}
      <label>
        <span>Essay</span>
        <textarea class="essay" name="essay">${escapeHtml(draft.essay)}</textarea>
      </label>
      <p class="note">Leave a blank line between paragraphs. Mark the highlighted text and its publication number as {text}[3]. Use [1, 2] when a span cites more than one paper.</p>
      <div id="cite-papers"></div>
      <div class="actions">
        <button class="save" type="submit">Save program</button>
      </div>
    </form>
  </div>`;
  app.querySelectorAll("[data-program]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.programDraft = null;
      state.selected = state.data.program_pages.find((program) => program.id === btn.dataset.program);
      render();
    });
  });
  const essay = document.querySelector("#program-form [name=essay]");
  essay.addEventListener("input", () => {
    readProgramForm();
    renderCitePapers(current.id);
  });
  renderCitePapers(current.id);
  document.getElementById("program-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    readProgramForm();
    const bare = bareCites(state.programDraft.essay);
    if (bare.length) {
      setStatus(`Put each citation on a highlighted span, such as {text}[3]. Unmarked citations: ${bare.join(" ")}`);
      return;
    }
    const papers = citePaperRows(current.id).map((row) => paperFromChoice(row.n, row.value)).filter(Boolean);
    const missing = citedNumbers(state.programDraft.essay).filter((n) => !papers.some((paper) => paper.n === n));
    if (missing.length) {
      setStatus(`Choose a paper for ${missing.map((n) => `[${n}]`).join(", ")}`);
      return;
    }
    await save(`/api/program/${current.id}`, {
      question: state.programDraft.question,
      take: state.programDraft.take,
      essay: state.programDraft.essay,
      papers
    });
    state.programDraft = null;
    state.selected = state.data.program_pages.find((program) => program.id === current.id);
    render();
  });
}

function programDraft(program) {
  if (!state.programDraft || state.programDraft.id !== program.id) {
    state.programDraft = {
      id: program.id,
      question: program.question,
      take: program.take,
      essay: program.essay,
      papers: (program.papers || []).map((paper) => ({ ...paper }))
    };
  }
  return state.programDraft;
}

function readProgramForm() {
  const form = document.getElementById("program-form");
  if (!form || !state.programDraft) return;
  state.programDraft.question = form.question.value;
  state.programDraft.take = form.take.value;
  state.programDraft.essay = form.essay.value;
  state.programDraft.papers = citePaperRows(state.programDraft.id).map((row) => paperFromChoice(row.n, row.value)).filter(Boolean);
}

function renderCitePapers(programId) {
  const box = document.getElementById("cite-papers");
  if (!box || !state.programDraft) return;
  const numbers = paperNumbers(state.programDraft);
  const bare = bareCites(state.programDraft.essay);
  box.innerHTML = `<h3>Cited papers</h3>
    <p class="note">The essay supplies the numbers. Choose the paper that belongs to each one.</p>
    ${bare.length ? `<p class="warn">These citations need highlighted text around them: ${escapeHtml(bare.join(" "))}</p>` : ""}
    ${numbers.map((n) => {
      const current = paperChoiceValue(state.programDraft.papers.find((paper) => paper.n === n));
      return `<label class="cite-row"><span>[${escapeHtml(n)}]</span><select name="paper_${escapeAttr(n)}">${paperOptions(programId, current)}</select></label>`;
    }).join("") || `<p class="note">No publication numbers yet. Add a citation such as {text}[1].</p>`}`;
  box.querySelectorAll("select").forEach((select) => {
    select.addEventListener("change", () => readProgramForm());
  });
}

function paperNumbers(draft) {
  const fromEssay = citedNumbers(draft.essay);
  const fromPapers = (draft.papers || []).map((paper) => paper.n);
  return [...new Set([...fromEssay, ...fromPapers])].sort((a, b) => Number(a) - Number(b));
}

function citedNumbers(essay) {
  return [...String(essay || "").matchAll(/\{[^{}]*\}\[([0-9]+(?:\s*,\s*[0-9]+)*)\]/g)]
    .flatMap((match) => match[1].split(",").map((item) => item.trim()).filter(Boolean));
}

function bareCites(essay) {
  return String(essay || "").replace(/\{[^{}]*\}\[([0-9]+(?:\s*,\s*[0-9]+)*)\]/g, "").match(/\[[0-9]+(?:\s*,\s*[0-9]+)*\]/g) || [];
}

function citePaperRows(programId) {
  return paperNumbers(state.programDraft).map((n) => {
    const select = document.querySelector(`#program-form [name="paper_${n}"]`);
    return { n, value: select ? select.value : paperChoiceValue((state.programDraft.papers || []).find((paper) => paper.n === n)) };
  });
}

function paperChoiceValue(paper) {
  if (!paper) return "";
  if (paper.wip) {
    const match = state.data.working.find((item) => item.title === paper.title || item.short_title === paper.title);
    return match ? `working:${match.slug}` : `wip:${paper.title}`;
  }
  return paper.key ? `published:${paper.key}` : "";
}

function paperFromChoice(n, value) {
  if (!value) return null;
  if (value.startsWith("working:")) {
    const paper = state.data.working.find((item) => item.slug === value.slice(8));
    return paper ? { n, key: "", title: paper.short_title || paper.title, wip: true } : null;
  }
  if (value.startsWith("wip:")) return { n, key: "", title: value.slice(4), wip: true };
  if (value.startsWith("published:")) return { n, key: value.slice(10), title: "", wip: false };
  return null;
}

function paperOptions(programId, selected) {
  const published = state.data.published;
  const working = state.data.working;
  const inProgram = (paper) => paper.program === programId || paper.secondary === programId;
  const option = (value, label) => `<option value="${escapeAttr(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(label)}</option>`;
  const group = (label, items) => items.length ? `<optgroup label="${escapeAttr(label)}">${items.join("")}</optgroup>` : "";
  return `<option value="">Choose a paper</option>
    ${group("This program", [
      ...published.filter(inProgram).map((paper) => option(`published:${paper.key}`, `${paper.short_title || paper.title} (${paper.year})`)),
      ...working.filter(inProgram).map((paper) => option(`working:${paper.slug}`, `${paper.short_title || paper.title} (working)`))
    ])}
    ${group("Other papers", [
      ...published.filter((paper) => !inProgram(paper)).map((paper) => option(`published:${paper.key}`, `${paper.short_title || paper.title} (${paper.year})`)),
      ...working.filter((paper) => !inProgram(paper)).map((paper) => option(`working:${paper.slug}`, `${paper.short_title || paper.title} (working)`))
    ])}`;
}

async function save(url, payload) {
  setStatus("Saving…");
  const res = await fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  const body = await res.json();
  if (!res.ok) {
    setStatus(body.error || "Save failed");
    throw new Error(body.error || "Save failed");
  }
  state.change = body.change || null;
  await load();
  if (state.change) {
    setStatus("Saved. The History tab has the field changes and file diff.");
  } else {
    setStatus("No changes to save.");
  }
}

async function loadHistory() {
  const res = await fetch("/api/history");
  state.history = await res.json();
}

async function renderHistory() {
  await loadHistory();
  const current = state.selected && state.history.find((entry) => entry.id === state.selected);
  app.innerHTML = `<div class="layout">
    <div>
      <p class="note">${state.history.length} saved changes</p>
      <div class="history-list">
        ${state.history.map((entry) => `<button type="button" data-history="${escapeAttr(entry.id)}">${escapeHtml(entry.summary)}<br><span class="note">${escapeHtml(entry.at)}</span></button>`).join("") || "<p class='note'>No saves yet.</p>"}
      </div>
      <div class="actions"><button class="ghost" type="button" id="undo-save">Undo last save</button></div>
    </div>
    <div id="history-detail">${current ? "<p class='note'>Loading diff…</p>" : "<p class='note'>Choose a save to see what changed.</p>"}</div>
  </div>`;
  app.querySelectorAll("[data-history]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      state.selected = btn.dataset.history;
      const res = await fetch(`/api/history/${encodeURIComponent(state.selected)}`);
      const entry = await res.json();
      renderHistoryDetail(entry);
    });
  });
  document.getElementById("undo-save").addEventListener("click", undoLastSave);
  if (current) {
    const res = await fetch(`/api/history/${encodeURIComponent(current.id)}`);
    renderHistoryDetail(await res.json());
  }
}

function renderHistoryDetail(entry) {
  const detail = document.getElementById("history-detail");
  if (!detail) return;
  detail.innerHTML = changeHtml(entry);
}

function showChange(entry) {
  const panel = document.createElement("section");
  panel.className = "panel change";
  panel.innerHTML = changeHtml(entry);
  app.appendChild(panel);
}

function changeHtml(entry) {
  const fields = (entry.fields || []).map((item) => `
    <div class="field-change">
      <strong>${escapeHtml(item.field)}</strong>
      <div>Before: ${escapeHtml(item.before || "—")}</div>
      <div>After: ${escapeHtml(item.after || "—")}</div>
    </div>`).join("") || "<p class='note'>No field text changed. The file diff is below.</p>";
  const diffs = Object.entries(entry.diffs || {}).map(([path, diff]) => `
    <h3>${escapeHtml(path)}</h3>
    <pre class="diff">${colorDiff(diff)}</pre>`).join("");
  return `<h2>${escapeHtml(entry.summary)}</h2>
    <p class="note">${escapeHtml(entry.at)}</p>
    ${fields}
    ${diffs}`;
}

function colorDiff(diff) {
  return String(diff || "").split("\n").map((line) => {
    const safe = escapeHtml(line);
    if (line.startsWith("+") && !line.startsWith("+++")) return `<span class="add">${safe}</span>`;
    if (line.startsWith("-") && !line.startsWith("---")) return `<span class="del">${safe}</span>`;
    return safe;
  }).join("\n");
}

async function undoLastSave() {
  setStatus("Undoing…");
  const res = await fetch("/api/history/undo", { method: "POST" });
  const body = await res.json();
  if (!res.ok) {
    setStatus(body.error || "Undo failed");
    return;
  }
  state.change = body.change || null;
  state.selected = null;
  await load();
  setStatus("Restored the files from before the last save.");
}

function field(label, name, value) {
  return `<label><span>${label}</span><input name="${name}" value="${escapeAttr(value || "")}"></label>`;
}
function area(label, name, value) {
  return `<label><span>${label}</span><textarea name="${name}">${escapeHtml(value || "")}</textarea></label>`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function escapeAttr(value) { return escapeHtml(value); }

document.getElementById("import-file").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  if (!window.confirm("Import this file and replace the site copy?")) return;
  setStatus("Importing…");
  const text = await file.text();
  const res = await fetch("/api/import", { method: "POST", headers: { "Content-Type": "text/markdown; charset=utf-8" }, body: text });
  const body = await res.json();
  if (!res.ok) {
    setStatus(body.error || "Import failed");
    return;
  }
  state.change = body.change || null;
  state.selected = null;
  state.programDraft = null;
  await load();
  setStatus(state.change ? "Imported. The History tab has the field changes and file diff." : "The imported file matched the current copy.");
});

load().catch((error) => { app.textContent = error.message; });
