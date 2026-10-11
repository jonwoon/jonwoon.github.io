(function () {
  var root = document.querySelector("[data-research]");
  if (!root) return;

  var programs = ["rules", "power", "truth", "justice"];

  function idFromHash() {
    var id = (location.hash || "").replace("#", "");
    return programs.indexOf(id) === -1 ? "" : id;
  }

  function show(id) {
    root.setAttribute("data-program", id);
    root.querySelectorAll(".umb-tab").forEach(function (tab) {
      var on = id !== "" && tab.getAttribute("data-open") === id;
      tab.classList.toggle("is-on", on);
      if (on) tab.setAttribute("aria-current", "true");
      else tab.removeAttribute("aria-current");
    });
  }

  function parseCites(raw) {
    return String(raw || "").split(",").reduce(function (out, part) {
      var bits = part.trim().split(/[–-]/);
      if (bits.length === 2 && bits[0] && bits[1]) {
        var start = Number(bits[0]);
        var end = Number(bits[1]);
        for (var n = start; n <= end; n++) out.push(String(n));
      } else if (part.trim()) {
        out.push(part.trim());
      }
      return out;
    }, []);
  }

  function clearLit() {
    root.querySelectorAll(".is-lit").forEach(function (el) {
      el.classList.remove("is-lit");
    });
  }

  function light(panel, nums, key) {
    clearLit();
    panel.querySelectorAll(".cite[data-cites]").forEach(function (el) {
      var mine = parseCites(el.getAttribute("data-cites"));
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

  show(idFromHash());
  window.addEventListener("hashchange", function () {
    show(idFromHash());
  });

  root.querySelectorAll(".umb-tab").forEach(function (tab) {
    tab.addEventListener("mouseenter", function () {
      if (!root.getAttribute("data-program")) return;
      var id = tab.getAttribute("data-open");
      if (!id || root.getAttribute("data-program") === id) return;
      history.replaceState(null, "", "#" + id);
      show(id);
    });
  });

  root.addEventListener("mouseover", function (event) {
    var cite = event.target.closest(".cite[data-cites]");
    var paper = event.target.closest(".paper");
    var panel = event.target.closest(".program");
    if (!panel) return;
    if (cite) light(panel, parseCites(cite.getAttribute("data-cites")), cite.getAttribute("data-key"));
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
    var panel = event.target.closest(".program");
    if (!panel) return;
    if (cite) light(panel, parseCites(cite.getAttribute("data-cites")), cite.getAttribute("data-key"));
    else if (paper) light(panel, [paper.getAttribute("data-n")], null);
  });

  root.addEventListener("focusout", function (event) {
    if (event.relatedTarget && event.target.contains && event.target.contains(event.relatedTarget)) return;
    clearLit();
  });
})();
