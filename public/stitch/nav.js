(function () {
  document.querySelectorAll("[data-nav]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var slug = el.getAttribute("data-nav");
      if (slug && window.parent !== window) {
        window.parent.postMessage({ type: "navigate", slug: slug }, "*");
      }
    });
  });
})();
