(function () {
  var root = document.querySelector("[data-publications]");
  if (!root) return;

  var groupsEl = root.querySelector(".pub-groups");
  var rows = Array.prototype.slice.call(root.querySelectorAll(".pub-row"));
  var openKeys = {};

  function state() {
    return {
      by: root.getAttribute("data-by") || "date",
      sel: root.getAttribute("data-sel") || "all",
      asc: root.getAttribute("data-asc") === "true"
    };
  }

  function matches(row, by, sel) {
    if (!sel || sel === "all") return true;
    if (by === "program") return row.getAttribute("data-program") === sel;
    return (row.getAttribute("data-tags") || "").split(",").indexOf(sel) !== -1;
  }

  function sortRows(list, asc) {
    return list.slice().sort(function (a, b) {
      var year = Number(a.getAttribute("data-year")) - Number(b.getAttribute("data-year"));
      if (year !== 0) return asc ? year : -year;
      return Number(a.getAttribute("data-order")) - Number(b.getAttribute("data-order"));
    });
  }

  function option(by, key) {
    return root.querySelector('.pub-opt[data-by="' + by + '"][data-sel="' + key + '"]');
  }

  function applyOpen(row) {
    var on = !!openKeys[row.getAttribute("data-key")];
    row.classList.toggle("is-open", on);
    var title = row.querySelector(".pub-title");
    if (title && title.tagName === "BUTTON") title.setAttribute("aria-expanded", on ? "true" : "false");
  }

  function show() {
    var current = state();
    var visible = sortRows(rows.filter(function (row) {
      return matches(row, current.by, current.sel);
    }), current.asc);
    var buckets;

    if (current.by === "date" || current.sel !== "all") {
      buckets = [{ key: current.sel, head: false, rows: visible }];
    } else {
      buckets = Array.prototype.map.call(root.querySelectorAll('.pub-opt[data-by="' + current.by + '"][data-sel]'), function (btn) {
        var key = btn.getAttribute("data-sel");
        if (!key || key === "all") return null;
        return {
          key: key,
          head: true,
          label: btn.getAttribute("data-label") || key,
          color: btn.getAttribute("data-color") || "#0e1116",
          rows: visible.filter(function (row) { return matches(row, current.by, key); })
        };
      }).filter(function (bucket) { return bucket && bucket.rows.length; });
    }

    groupsEl.textContent = "";
    var used = [];
    buckets.forEach(function (bucket, index) {
      var section = document.createElement("div");
      section.className = "pub-group" + (bucket.head ? " has-head" : "") + (index > 0 ? " is-follow" : "");
      section.setAttribute("data-key", bucket.key || "");
      if (bucket.head) {
        var head = document.createElement("div");
        head.className = "pub-head";
        head.style.color = bucket.color;
        var heading = document.createElement("h2");
        heading.textContent = bucket.label;
        var count = document.createElement("span");
        count.textContent = bucket.rows.length + (bucket.rows.length === 1 ? " paper" : " papers");
        head.appendChild(heading);
        head.appendChild(count);
        section.appendChild(head);
      }
      var lastYear = null;
      bucket.rows.forEach(function (row, rowIndex) {
        var node = used.indexOf(row) === -1 ? row : row.cloneNode(true);
        used.push(row);
        var year = node.getAttribute("data-year");
        var firstYear = year !== lastYear;
        lastYear = year;
        node.classList.toggle("is-year", firstYear);
        node.classList.toggle("is-year-rule", rowIndex !== 0 && firstYear);
        node.classList.toggle("is-rule", rowIndex !== 0 && !firstYear);
        node.classList.toggle("is-first", rowIndex === 0);
        applyOpen(node);
        section.appendChild(node);
      });
      groupsEl.appendChild(section);
    });
    sync(current);
  }

  function sync(current) {
    root.querySelectorAll(".pub-mode").forEach(function (btn) {
      var on = btn.getAttribute("data-by") === current.by;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    root.querySelectorAll(".pub-opt").forEach(function (btn) {
      var on = false;
      if (btn.getAttribute("data-by") === current.by) {
        if (btn.hasAttribute("data-asc")) on = btn.getAttribute("data-asc") === (current.asc ? "true" : "false");
        else on = (btn.getAttribute("data-sel") || "all") === current.sel;
      }
      btn.classList.toggle("is-on", on);
    });
    var dir = root.querySelector(".pub-dir");
    if (dir) dir.textContent = current.asc ? "oldest first ⇅" : "newest first ⇅";
    root.querySelectorAll(".pub-tag").forEach(function (chip) {
      var group = chip.closest(".pub-group");
      var groupKey = group ? group.getAttribute("data-key") : "";
      var on = current.by === chip.getAttribute("data-type") && (current.sel === chip.getAttribute("data-tag") || (current.sel === "all" && groupKey === chip.getAttribute("data-tag")));
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var note = root.querySelector(".pub-note");
    if (note) {
      var grouped = (current.by === "topic" || current.by === "method") && current.sel === "all";
      note.hidden = !grouped;
      if (grouped) note.textContent = "Papers with more than one " + current.by + " appear under each.";
    }
  }

  root.querySelectorAll(".pub-mode").forEach(function (btn) {
    btn.addEventListener("click", function () {
      root.setAttribute("data-by", btn.getAttribute("data-by"));
      root.setAttribute("data-sel", "all");
      show();
    });
  });

  root.querySelectorAll(".pub-opt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.hasAttribute("data-asc")) root.setAttribute("data-asc", btn.getAttribute("data-asc"));
      else root.setAttribute("data-sel", btn.getAttribute("data-sel") || "all");
      if (btn.getAttribute("data-by")) root.setAttribute("data-by", btn.getAttribute("data-by"));
      show();
    });
  });

  var dir = root.querySelector(".pub-dir");
  if (dir) {
    dir.addEventListener("click", function () {
      root.setAttribute("data-asc", root.getAttribute("data-asc") === "true" ? "false" : "true");
      show();
    });
  }

  root.addEventListener("click", function (event) {
    var title = event.target.closest(".pub-title");
    if (title && title.tagName === "BUTTON") {
      var key = title.closest(".pub-row").getAttribute("data-key");
      openKeys[key] = !openKeys[key];
      root.querySelectorAll(".pub-row").forEach(function (row) {
        if (row.getAttribute("data-key") === key) applyOpen(row);
      });
      return;
    }
    var tag = event.target.closest(".pub-tag");
    if (tag) {
      root.setAttribute("data-by", tag.getAttribute("data-type"));
      root.setAttribute("data-sel", tag.getAttribute("data-tag"));
      show();
      return;
    }
    var program = event.target.closest(".pub-prog");
    if (program) {
      root.setAttribute("data-by", "program");
      root.setAttribute("data-sel", program.getAttribute("data-program"));
      show();
    }
  });

  show();
})();
