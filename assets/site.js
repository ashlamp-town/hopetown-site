(function () {
  var root = document.documentElement;
  var KEY = "hopetown-lang";

  function apply(lang) {
    var en = lang === "en";
    root.lang = en ? "en" : "zh-CN";
    root.dataset.lang = en ? "en" : "zh";
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-set-lang") === (en ? "en" : "zh");
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    var links = document.querySelectorAll("[data-href-zh][data-href-en]");
    for (var j = 0; j < links.length; j++) {
      links[j].setAttribute("href", en ? links[j].getAttribute("data-href-en") : links[j].getAttribute("data-href-zh"));
    }
    try {
      localStorage.setItem(KEY, en ? "en" : "zh");
    } catch (e) {}
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-set-lang]");
    if (!btn) return;
    apply(btn.getAttribute("data-set-lang"));
  });

  apply(root.dataset.lang === "en" ? "en" : "zh");

  var viewer = document.getElementById("viewer");
  var viewerImg = document.getElementById("viewer-img");
  if (viewer && viewerImg && typeof viewer.showModal === "function") {
    document.addEventListener("click", function (event) {
      var shot = event.target.closest(".shot");
      if (!shot) return;
      var img = shot.querySelector("img");
      viewerImg.src = shot.getAttribute("data-full");
      viewerImg.alt = img ? img.alt : "";
      viewer.showModal();
    });
    viewer.addEventListener("click", function (event) {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", function () {
      viewerImg.removeAttribute("src");
    });
  }
})();
