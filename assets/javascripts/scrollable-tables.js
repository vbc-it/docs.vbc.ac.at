// Keyboard access to wide tables.
//
// The theme wraps tables in a scroll container. When a table is wider than
// the page, keyboard users need to focus that container to scroll it with the
// arrow keys (WCAG 2.1.1). Containers that scroll get tabindex="0", a region
// role, and a name; containers that fit get none, so they add no Tab stop.
(function () {
  "use strict";

  // Name: the caption, else the section heading above the table. Landmark
  // names must be unique, so repeated names get a number.
  function label(wrapper) {
    var caption = wrapper.querySelector("caption");
    var heading = null;
    for (var el = wrapper.previousElementSibling; el && !heading; el = el.previousElementSibling) {
      if (/^H[1-6]$/.test(el.tagName)) heading = el;
    }
    var name = (caption || heading || { textContent: "" }).textContent.replace(/\u00b6/g, "").trim();
    return "Table" + (name ? ": " + name : "") + " (scrolls sideways)";
  }

  function uniqueNames() {
    var seen = {};
    document.querySelectorAll('.md-typeset__scrollwrap[role="region"]').forEach(function (wrapper) {
      var name = wrapper.dataset.baseLabel;
      seen[name] = (seen[name] || 0) + 1;
      wrapper.setAttribute("aria-label", seen[name] > 1 ? name.replace(" (scrolls", " " + seen[name] + " (scrolls") : name);
    });
  }

  function update() {
    document.querySelectorAll(".md-typeset__scrollwrap").forEach(function (wrapper) {
      var scrolls = wrapper.scrollWidth > wrapper.clientWidth + 1;
      if (scrolls && !wrapper.hasAttribute("tabindex")) {
        wrapper.setAttribute("tabindex", "0");
        wrapper.setAttribute("role", "region");
        wrapper.dataset.baseLabel = label(wrapper);
      } else if (!scrolls && wrapper.getAttribute("tabindex") === "0") {
        wrapper.removeAttribute("tabindex");
        wrapper.removeAttribute("role");
        wrapper.removeAttribute("aria-label");
      }
    });
    uniqueNames();
  }

  var timer;
  window.addEventListener("resize", function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(update, 150);
  });
  if (document.readyState === "complete") update();
  else window.addEventListener("load", update);
})();
