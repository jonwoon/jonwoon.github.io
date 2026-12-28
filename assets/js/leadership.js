(function () {
  var root = document.querySelector("[data-leadership]");
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll(".bird-card"));
  var select = root.querySelector("[data-bird-select]");
  var prev = root.querySelector("[data-bird-prev]");
  var next = root.querySelector("[data-bird-next]");
  var random = root.querySelector("[data-bird-random]");
  var count = root.querySelector("[data-bird-count]");
  var index = 0;

  function show(nextIndex) {
    index = Math.max(0, Math.min(cards.length - 1, nextIndex));
    cards.forEach(function (card, i) {
      var on = i === index;
      card.classList.toggle("is-on", on);
      card.hidden = !on;
    });
    if (select) select.value = String(index + 1);
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === cards.length - 1;
    if (count) count.textContent = (index + 1) + " / " + cards.length;
    if (history.replaceState) history.replaceState(null, "", "#" + (index + 1));
  }

  function showRandom() {
    if (cards.length < 2) return;
    var nextIndex = index;
    while (nextIndex === index) nextIndex = Math.floor(Math.random() * cards.length);
    show(nextIndex);
  }

  if (prev) prev.addEventListener("click", function () { show(index - 1); });
  if (next) next.addEventListener("click", function () { show(index + 1); });
  if (random) random.addEventListener("click", showRandom);
  if (select) select.addEventListener("change", function () { show(Number(select.value) - 1); });
  document.addEventListener("keydown", function (event) {
    if (event.target.tagName === "INPUT" || event.target.tagName === "SELECT" || event.target.tagName === "TEXTAREA") return;
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  var start = Number((location.hash || "").replace("#", ""));
  show(start >= 1 ? start - 1 : 0);
})();
