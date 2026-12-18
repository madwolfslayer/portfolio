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
})();
