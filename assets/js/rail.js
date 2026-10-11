(function () {
  var rail = document.querySelector(".rail");
  if (!rail) return;

  var menu = rail.querySelector(".rail-menu");
  var group = rail.querySelector(".rail-group");
  var research = group && group.querySelector(".rail-link");
  var narrow = window.matchMedia("(max-width: 960px)");
  var coarse = window.matchMedia("(hover: none), (pointer: coarse)");

  function setMenu(open) {
    rail.classList.toggle("is-open", open);
    if (menu) menu.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function researchOpen() {
    return group.matches(":hover") || group.matches(":focus-within") || group.classList.contains("is-open");
  }

  function syncResearch() {
    if (!research) return;
    research.setAttribute("aria-expanded", researchOpen() ? "true" : "false");
  }

  if (menu) {
    menu.addEventListener("click", function () {
      setMenu(!rail.classList.contains("is-open"));
    });
  }

  function latchResearch() {
    group.classList.add("is-open");
    syncResearch();
  }

  if (group && research) {
    group.addEventListener("mouseenter", latchResearch);
    group.addEventListener("focusin", latchResearch);
    research.addEventListener("click", function (event) {
      if (coarse.matches && !group.classList.contains("is-open")) {
        event.preventDefault();
        latchResearch();
      }
    });
  }

  document.addEventListener("click", function (event) {
    if (!narrow.matches || rail.contains(event.target)) return;
    setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    setMenu(false);
  });
})();
