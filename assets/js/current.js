(function () {
  var root = document.querySelector("[data-current]");
  if (!root) return;

  var main = document.querySelector(".shell-main");
  var list = root.querySelector(".work-list");
  var pending = null;

  function viewFromHash() {
    var id = (location.hash || "").replace(/^#/, "");
    if (!id) return "";
    var known = false;
    root.querySelectorAll(".view-tab").forEach(function (tab) {
      if (tab.getAttribute("data-view") === id) known = true;
    });
    return known ? id : "";
  }

  function paint(view) {
    root.setAttribute("data-view", view);
    if (main) {
      var panel = view ? root.querySelector('.feature[data-panel="' + view + '"]') : null;
      main.style.backgroundColor = panel ? panel.getAttribute("data-ground") : "";
    }
    root.querySelectorAll(".view-tab").forEach(function (tab) {
      var on = tab.getAttribute("data-view") === view;
      tab.classList.toggle("is-on", on);
      if (on) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });
    root.querySelectorAll(".feature, .all-view").forEach(function (panel) {
      panel.classList.toggle("is-shown", panel.getAttribute("data-panel") === view);
    });
  }

  function closeRows() {
    if (!list) return;
    list.querySelectorAll(".work-row.is-open").forEach(function (row) {
      row.classList.remove("is-open");
      var lead = row.querySelector(".work-lead");
      if (lead) lead.setAttribute("aria-expanded", "false");
    });
  }

  function applyList() {
    if (!list) return;
    var filter = list.getAttribute("data-filter") || "";
    var featured = list.getAttribute("data-featured") !== "false";
    list.querySelectorAll(".work-row").forEach(function (row) {
      var programOk = !filter || row.getAttribute("data-program") === filter;
      var featureOk = featured || row.getAttribute("data-featured") !== "true";
      row.hidden = !(programOk && featureOk);
    });
    root.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.setAttribute("aria-pressed", (chip.getAttribute("data-filter") || "") === filter ? "true" : "false");
    });
    var toggle = root.querySelector(".feat-toggle");
    if (toggle) toggle.textContent = featured ? "hide featured" : "show featured too";
  }

  function show(view) {
    paint(view);
    if (view !== "all") return;
    if (pending) {
      list.setAttribute("data-filter", pending.filter || "");
      list.setAttribute("data-featured", pending.featured ? "true" : "false");
      pending = null;
      closeRows();
    }
    applyList();
  }

  function clearLit() {
    root.querySelectorAll(".is-lit").forEach(function (el) {
      el.classList.remove("is-lit");
    });
  }

  function light(panel, nums, key) {
    clearLit();
    panel.querySelectorAll(".cite[data-cites]").forEach(function (el) {
      var mine = String(el.getAttribute("data-cites") || "").split(",");
      var hit = nums.some(function (n) { return mine.indexOf(n) !== -1; });
      if (key) {
        if (el.getAttribute("data-key") === key) el.classList.add("is-lit");
      } else if (hit) {
        el.classList.add("is-lit");
      }
    });
    panel.querySelectorAll(".paper").forEach(function (el) {
      if (nums.indexOf(el.getAttribute("data-n")) !== -1) el.classList.add("is-lit");
    });
  }

  show(viewFromHash());
  window.addEventListener("hashchange", function () {
    show(viewFromHash());
    clearLit();
  });

  root.querySelectorAll(".view-tab").forEach(function (tab) {
    tab.addEventListener("mouseenter", function () {
      if (!root.getAttribute("data-view")) return;
      var id = tab.getAttribute("data-view");
      if (!id || root.getAttribute("data-view") === id) return;
      if (id === "all") {
        pending = { filter: list.getAttribute("data-filter") || "", featured: true };
      }
      history.replaceState(null, "", "#" + id);
      show(id);
      clearLit();
    });
    tab.addEventListener("click", function () {
      if (tab.getAttribute("data-view") !== "all") return;
      pending = { filter: list.getAttribute("data-filter") || "", featured: true };
    });
  });

  root.querySelectorAll("[data-open-all]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      pending = {
        filter: link.getAttribute("data-filter") || "",
        featured: link.getAttribute("data-featured") === "true"
      };
      if (viewFromHash() === "all") show("all");
      else location.hash = "all";
    });
  });

  root.querySelectorAll(".filter-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      list.setAttribute("data-filter", chip.getAttribute("data-filter") || "");
      closeRows();
      applyList();
    });
  });

  var featToggle = root.querySelector(".feat-toggle");
  if (featToggle) {
    featToggle.addEventListener("click", function () {
      var on = list.getAttribute("data-featured") !== "false";
      list.setAttribute("data-featured", on ? "false" : "true");
      applyList();
    });
  }

  root.querySelectorAll(".mode-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-mode");
      list.setAttribute("data-mode", mode);
      root.querySelectorAll(".mode-btn").forEach(function (other) {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
    });
  });

  root.querySelectorAll(".work-lead").forEach(function (lead) {
    lead.addEventListener("click", function () {
      var row = lead.closest(".work-row");
      var open = row.classList.contains("is-open");
      closeRows();
      if (!open) {
        row.classList.add("is-open");
        lead.setAttribute("aria-expanded", "true");
      }
    });
  });

  root.addEventListener("mouseover", function (event) {
    var cite = event.target.closest(".cite[data-cites]");
    var paper = event.target.closest(".paper");
    var panel = event.target.closest(".feature");
    if (!panel) return;
    if (cite) light(panel, [cite.getAttribute("data-cites")], cite.getAttribute("data-key"));
    else if (paper) light(panel, [paper.getAttribute("data-n")], null);
  });

  root.addEventListener("mouseout", function (event) {
    var el = event.target.closest(".cite[data-cites], .paper");
    if (!el || (event.relatedTarget && el.contains(event.relatedTarget))) return;
    clearLit();
  });

  root.addEventListener("focusin", function (event) {
    var cite = event.target.closest(".cite[data-cites]");
    var paper = event.target.closest(".paper");
    var panel = event.target.closest(".feature");
    if (!panel) return;
    if (cite) light(panel, [cite.getAttribute("data-cites")], cite.getAttribute("data-key"));
    else if (paper) light(panel, [paper.getAttribute("data-n")], null);
  });

  root.addEventListener("focusout", function (event) {
    if (event.relatedTarget && root.contains(event.relatedTarget)) {
      if (!event.relatedTarget.closest(".cite[data-cites], .paper")) clearLit();
      return;
    }
    clearLit();
  });
})();
