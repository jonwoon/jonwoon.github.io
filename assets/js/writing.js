(function () {
  var root = document.querySelector("[data-writing]");
  if (!root) return;

  var items = root.querySelectorAll("[data-essay]");
  var panels = root.querySelectorAll("[data-panel]");

  function show(id) {
    items.forEach(function (item) {
      item.classList.toggle("is-on", item.getAttribute("data-essay") === id);
    });
    panels.forEach(function (panel) {
      panel.classList.toggle("is-on", panel.getAttribute("data-panel") === id);
    });
  }

  items.forEach(function (item) {
    var id = item.getAttribute("data-essay");
    item.addEventListener("mouseenter", function () { show(id); });
    item.addEventListener("focus", function () { show(id); });
  });
})();
