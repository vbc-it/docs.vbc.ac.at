// Pre-select the content tab that matches the visitor's operating system.
//
// Tab labels must be exactly "macOS", "Windows", "Linux", "iOS", or "Android"
// to match. A tab set without a matching label selects a tab labelled
// "Other ..." if it has one, otherwise it keeps the default first tab. Without
// JavaScript, the first tab shows as usual.
(function () {
  "use strict";

  function detectPlatform() {
    var platform =
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      "";
    var userAgent = navigator.userAgent || "";
    // Phones and tablets match only mobile tabs; desktop tab sets fall back.
    if (/Android/i.test(userAgent)) return "Android";
    if (/iPhone|iPad|iPod/i.test(userAgent)) return "iOS";
    // iPadOS reports itself as a Mac; touch support tells them apart.
    if (/^Mac/i.test(platform) && navigator.maxTouchPoints > 1) return "iOS";
    if (/^Mac|macOS/i.test(platform)) return "macOS";
    if (/^Win/i.test(platform)) return "Windows";
    if (/Linux|X11/i.test(platform)) return "Linux";
    return null;
  }

  function selectTab(tabSet, label) {
    var input = tabSet.querySelector(
      ':scope > input[id="' + label.getAttribute("for") + '"]'
    );
    if (!input || input.checked) return;
    input.checked = true;
    // The theme updates the active tab indicator on change events.
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function preselectTabs() {
    var platform = detectPlatform();
    document.querySelectorAll(".tabbed-set").forEach(function (tabSet) {
      var labels = Array.prototype.slice.call(
        tabSet.querySelectorAll(":scope > .tabbed-labels > label")
      );
      var match = labels.find(function (label) {
        return platform && label.textContent.trim() === platform;
      });
      var fallback = labels.find(function (label) {
        return /^Other\b/i.test(label.textContent.trim());
      });
      var target = match || fallback;
      if (target) selectTab(tabSet, target);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", preselectTabs);
  } else {
    preselectTabs();
  }
})();
