(function () {
  var dropdowns = document.querySelectorAll(".nav-dropdown");
  if (!dropdowns.length) return;

  function fineHover() {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function setOpen(dropdown, open) {
    var button = dropdown.querySelector(".nav-dropdown-toggle");
    dropdown.classList.toggle("is-open", open);
    if (button) button.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeAll(except) {
    dropdowns.forEach(function (dropdown) {
      if (dropdown !== except) setOpen(dropdown, false);
    });
  }

  dropdowns.forEach(function (dropdown) {
    var button = dropdown.querySelector(".nav-dropdown-toggle");
    if (!button) return;

    if (dropdown.classList.contains("nav-cloud")) {
      var cloudLink = dropdown.querySelector(".nav-dropdown-menu a");
      var openedByHover = false;
      var hoverTimer;

      function openCloud() {
        clearTimeout(hoverTimer);
        closeAll(dropdown);
        setOpen(dropdown, true);
      }

      button.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        // The first mouse click keeps a menu that opened on hover open.
        if (dropdown.classList.contains("is-open") && !(openedByHover && event.detail > 0)) {
          setOpen(dropdown, false);
        } else {
          openCloud();
        }
        openedByHover = false;
      });

      button.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          openCloud();
          openedByHover = false;
          cloudLink.focus();
        }
      });

      cloudLink.addEventListener("keydown", function (event) {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          button.focus();
        }
      });

      dropdown.addEventListener("focusout", function (event) {
        if (event.relatedTarget && !dropdown.contains(event.relatedTarget)) {
          setOpen(dropdown, false);
        }
      });

      dropdown.addEventListener("pointerenter", function (event) {
        if (event.pointerType !== "mouse" || !fineHover()) return;
        clearTimeout(hoverTimer);
        if (!dropdown.classList.contains("is-open")) {
          openCloud();
          openedByHover = true;
        }
      });

      dropdown.addEventListener("pointerleave", function (event) {
        if (event.pointerType !== "mouse" || !fineHover()) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(function () {
          if (!openedByHover) return;
          if (document.activeElement === cloudLink) return;
          setOpen(dropdown, false);
          openedByHover = false;
        }, 150);
      });

      return;
    }


    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var willOpen = !dropdown.classList.contains("is-open");
      closeAll();
      setOpen(dropdown, willOpen);
    });

    dropdown.addEventListener("mouseenter", function () {
      if (!fineHover()) return;
      closeAll();
      setOpen(dropdown, true);
    });

    dropdown.addEventListener("mouseleave", function () {
      if (!fineHover()) return;
      setOpen(dropdown, false);
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-dropdown")) closeAll();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var open = document.querySelector(".nav-dropdown.is-open");
    closeAll();
    if (open) {
      var button = open.querySelector(".nav-dropdown-toggle");
      if (button) button.focus();
    }
  });
})();
