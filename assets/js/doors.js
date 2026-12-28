(function () {
  var main = document.querySelector(".shell-main");
  if (!main) return;
  var doors = main.querySelectorAll("[data-door-key]");

  function select(key) {
    main.setAttribute("data-door", key);
    doors.forEach(function (door) {
      door.classList.toggle("is-active", door.getAttribute("data-door-key") === key);
    });
  }

  doors.forEach(function (door) {
    door.addEventListener("mouseenter", function () {
      select(door.getAttribute("data-door-key"));
    });
    door.addEventListener("focus", function () {
      select(door.getAttribute("data-door-key"));
    });
  });
})();
