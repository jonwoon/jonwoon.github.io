(function () {
  var menuBtn = document.querySelector("[data-menu]");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll("[data-more]").forEach(function (more) {
    var btn = more.querySelector(".more-btn");
    if (!btn) return;
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      var open = more.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.querySelectorAll("[data-expand]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest("[data-card]");
      if (!card) return;
      var open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? (btn.dataset.closeLabel || "less") : (btn.dataset.openLabel || "more");
      card.querySelectorAll("[data-clamp]").forEach(function (el) {
        el.classList.toggle(el.dataset.clamp, !open);
      });
      var abstract = card.querySelector("[data-abstract]");
      if (abstract) abstract.hidden = !open;
    });
  });

  var pubs = document.querySelector("[data-pubs]");
  if (pubs) {
    var oldest = false;
    var grouped = false;
    var only = "";
    var sortBtn = pubs.querySelector("[data-sort]");
    var groupBtn = pubs.querySelector("[data-group]");
    var filters = pubs.querySelector("[data-filters]");
    var list = pubs.querySelector("[data-pub-list]");

    function cards() {
      return Array.prototype.slice.call(list.querySelectorAll("[data-pub]"));
    }

    function render() {
      var items = cards();
      items.sort(function (a, b) {
        var year = Number(a.dataset.year) - Number(b.dataset.year);
        if (year === 0) return a.dataset.title.localeCompare(b.dataset.title);
        return oldest ? year : -year;
      });
      items.forEach(function (card) { list.appendChild(card); });

      var groups = list.querySelectorAll("[data-group-block]");
      groups.forEach(function (group) { group.remove(); });

      if (!grouped) {
        list.classList.add("cards");
        list.classList.remove("pub-groups");
        items.forEach(function (card) {
          card.hidden = false;
          list.appendChild(card);
        });
        if (filters) filters.hidden = true;
        return;
      }

      list.classList.remove("cards");
      list.classList.add("pub-groups");
      items.forEach(function (card) { card.hidden = true; });
      if (filters) filters.hidden = false;
      var programs = ["rules", "power", "truth", "justice"];
      var labels = {
        rules: "Democracy's Rules",
        power: "Power, Contested",
        truth: "Truth, Mediated",
        justice: "The Scope of Justice"
      };
      programs.forEach(function (id) {
        if (only && only !== id) return;
        var block = document.createElement("section");
        block.className = "group";
        block.dataset.groupBlock = id;
        var heading = document.createElement("h2");
        heading.textContent = labels[id];
        var grid = document.createElement("div");
        grid.className = "cards";
        items.forEach(function (card) {
          var match = card.dataset.program === id || card.dataset.secondary === id;
          if (match) {
            card.hidden = false;
            grid.appendChild(card);
          }
        });
        if (grid.children.length) {
          block.appendChild(heading);
          block.appendChild(grid);
          list.appendChild(block);
        }
      });
    }

    if (sortBtn) sortBtn.addEventListener("click", function () {
      oldest = !oldest;
      sortBtn.textContent = oldest ? "Sort newest first" : "Sort oldest first";
      render();
    });
    if (groupBtn) groupBtn.addEventListener("click", function () {
      grouped = !grouped;
      only = "";
      groupBtn.textContent = grouped ? "Show as one list" : "Group by program";
      if (filters) {
        filters.querySelectorAll("button").forEach(function (btn) {
          btn.setAttribute("aria-pressed", btn.dataset.program === "" ? "true" : "false");
        });
      }
      render();
    });
    if (filters) {
      filters.addEventListener("click", function (event) {
        var btn = event.target.closest("button");
        if (!btn) return;
        only = btn.dataset.program || "";
        filters.querySelectorAll("button").forEach(function (item) {
          item.setAttribute("aria-pressed", item === btn ? "true" : "false");
        });
        render();
      });
    }
  }

  var essay = document.querySelector(".essay-body");
  if (essay && window.matchMedia("(hover: hover) and (min-width: 861px)").matches) {
    function light(cites) {
      document.querySelectorAll(".seg, .side a").forEach(function (el) { el.classList.remove("is-lit"); });
      if (!cites.length) return;
      document.querySelectorAll(".seg").forEach(function (seg) {
        var own = (seg.dataset.cites || "").split(",");
        if (own.some(function (n) { return cites.indexOf(n) !== -1; })) seg.classList.add("is-lit");
      });
      cites.forEach(function (n) {
        var link = document.querySelector('.side a[data-paper="' + n + '"]');
        if (link) link.classList.add("is-lit");
      });
    }
    essay.querySelectorAll(".seg[data-cites]").forEach(function (seg) {
      var cites = seg.dataset.cites.split(",");
      seg.addEventListener("mouseenter", function () { light(cites); });
      seg.addEventListener("mouseleave", function () { light([]); });
    });
    document.querySelectorAll(".side a[data-paper]").forEach(function (link) {
      link.addEventListener("mouseenter", function () { light([link.dataset.paper]); });
      link.addEventListener("mouseleave", function () { light([]); });
    });
  }

  document.querySelectorAll("[data-cite]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-cite");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { btn.textContent = "Copied"; });
      } else {
        window.prompt("Citation", text);
      }
    });
  });
})();
