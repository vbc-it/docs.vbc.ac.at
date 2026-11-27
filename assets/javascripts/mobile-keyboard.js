// Keyboard access to the mobile header and navigation drawer.
//
// Below the desktop breakpoint, the theme opens the navigation drawer and the
// search with <label> elements for hidden checkboxes. Labels are not
// focusable, so keyboard users skipped the menu and search icons, while Tab
// walked through every link of the closed, off-screen drawer. This script:
//
// - replaces the menu and search labels with real buttons that toggle the
//   same checkboxes (custom.css repeats the theme's breakpoints for them),
// - keeps the closed drawer out of the Tab order with `inert`,
// - moves focus into the drawer when it opens, and back to the menu button
//   when it closes (Escape closes it),
// - returns focus to the search button when search closes with Escape.
// Without JavaScript, the theme's labels stay as they are.
(function () {
  "use strict";

  // Same breakpoint as the theme's drawer layout (76.25em)
  var mobile = window.matchMedia("(max-width: 76.234375em)");
  var drawer = document.getElementById("__drawer");
  var search = document.getElementById("__search");
  var sidebar = document.querySelector(".md-sidebar--primary");
  if (!drawer || !sidebar) return;
  if (!sidebar.id) sidebar.id = "md-navigation-drawer";
  var searchOpenedByButton = false;

  function toButton(label, toggle, controls) {
    if (!label || !toggle) return null;
    var button = document.createElement("button");
    button.type = "button";
    button.className = label.className;
    button.dataset.toggle = toggle.id;
    button.setAttribute("aria-label", label.getAttribute("aria-label") || "");
    if (controls) button.setAttribute("aria-controls", controls);
    while (label.firstChild) button.appendChild(label.firstChild);
    button.addEventListener("click", function () {
      if (toggle === search) searchOpenedByButton = true;
      toggle.click(); // toggles the checkbox and fires the theme's change handler
    });
    label.replaceWith(button);
    return button;
  }

  var menuButton = toButton(document.querySelector('.md-header label[for="__drawer"]'), drawer, sidebar.id);
  var searchButton = toButton(document.querySelector('.md-header label[for="__search"]'), search);
  if (!menuButton) return;

  function update(moveFocus) {
    var open = drawer.checked;
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    // Desktop shows the sidebar inline; only the closed mobile drawer is hidden
    sidebar.inert = mobile.matches && !open;
    if (!moveFocus || !mobile.matches) return;
    if (open) {
      var target = sidebar.querySelector("a[href], button, label[tabindex]");
      if (target) target.focus();
    } else if (sidebar.contains(document.activeElement) || document.activeElement === document.body) {
      menuButton.focus();
    }
  }

  drawer.addEventListener("change", function () {
    update(true);
  });
  mobile.addEventListener("change", function () {
    update(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (mobile.matches && drawer.checked) {
      drawer.checked = false;
      drawer.dispatchEvent(new Event("change"));
    } else if (searchOpenedByButton && searchButton) {
      searchOpenedByButton = false;
      // Let the theme close the search first, then restore focus
      window.setTimeout(function () {
        searchButton.focus();
      }, 50);
    }
  });

  update(false);
})();
