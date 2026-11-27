// Mark links in the page content and footer (.md-typeset) that leave the
// docs or open in a new tab.
//
// Appends an icon and hidden text, so sighted and screen reader users both
// know before they follow the link (WCAG 3.2.5):
// - target="_blank": "open in new" icon, "(opens in new tab)"
// - other links to another host: arrow icon, "(external link)"
// Intranet links keep their CSS badge and get no external icon.
(function () {
  "use strict";

  // The site's own hosts: the one serving the page and the canonical one.
  var ownHosts = [location.host];
  var canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) ownHosts.push(new URL(canonical.href).host);

  function isExternal(link) {
    if (!/^https?:$/.test(link.protocol)) return false;
    if (ownHosts.indexOf(link.host) !== -1) return false;
    return link.hostname !== "biocenterat.sharepoint.com";
  }

  function addIndicator(link, modifier, label) {
    var indicator = document.createElement("span");
    indicator.className = "link-indicator link-indicator--" + modifier;
    var text = document.createElement("span");
    text.className = "link-indicator__text";
    text.textContent = " (" + label + ")";
    indicator.appendChild(text);
    link.appendChild(indicator);
  }

  function markLinks() {
    document.querySelectorAll(".md-typeset a[href]").forEach(function (link) {
      if (link.querySelector(".link-indicator")) return;
      // Image links (lightbox, badges) carry no text to mark.
      if (!link.textContent.trim()) return;
      if (link.target === "_blank") {
        addIndicator(link, "new-tab", "opens in new tab");
      } else if (isExternal(link)) {
        addIndicator(link, "external", "external link");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", markLinks);
  } else {
    markLinks();
  }
})();
