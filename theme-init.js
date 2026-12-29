(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("pss_theme");
  } catch (e) {}
  if (saved === "dark" || saved === "light") {
    document.documentElement.setAttribute("data-theme", saved);
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", saved);
  }
})();
