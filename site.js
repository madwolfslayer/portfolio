/* Small extra. Every page works without this file. */

(function () {
    "use strict";

    var root = document.documentElement;

    /* Glossary pop-ups: Escape hides an open one; it comes back on the next hover or focus */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") root.classList.add("tips-off");
    });
    document.addEventListener("focusin", function () {
        root.classList.remove("tips-off");
    });
    document.addEventListener("mouseover", function (e) {
        if (e.target.closest && e.target.closest(".term-wrap")) root.classList.remove("tips-off");
    });

    /* Learning Hub menu (<details>): Escape closes it and puts focus back on its label;
       a click anywhere outside closes it. Without this file it still opens and closes. */
    var menus = document.querySelectorAll(".nav-menu");
    document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        for (var i = 0; i < menus.length; i++) {
            if (menus[i].open) {
                menus[i].open = false;
                menus[i].querySelector("summary").focus();
            }
        }
    });
    document.addEventListener("click", function (e) {
        for (var i = 0; i < menus.length; i++) {
            if (menus[i].open && !menus[i].contains(e.target)) menus[i].open = false;
        }
    });
})();
