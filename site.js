/* Small extras. Every page works without this file. */

(function () {
    "use strict";

    var root = document.documentElement;

    /* Glossary tooltips: Escape hides an open tip; it comes back on the next hover or focus */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") root.classList.add("tips-off");
    });
    document.addEventListener("focusin", function () {
        root.classList.remove("tips-off");
    });
    document.addEventListener("mouseover", function (e) {
        if (e.target.closest && e.target.closest(".term-wrap")) root.classList.remove("tips-off");
    });

    /* Glossary page: filter the terms as you type */
    var tools = document.getElementById("glossary-tools");
    var input = document.getElementById("glossary-search");
    if (!tools || !input) return;

    var entries = Array.prototype.slice.call(document.querySelectorAll(".term-entry"));
    var groups = document.querySelectorAll(".letter-group");
    var count = document.getElementById("glossary-count");
    var empty = document.getElementById("glossary-empty");
    var total = entries.length;

    function searchText(entry) {
        var parts = entry.querySelectorAll("h3, .term-def, .term-why");
        var text = "";
        for (var i = 0; i < parts.length; i++) text += " " + parts[i].textContent;
        return text.toLowerCase();
    }
    var texts = entries.map(searchText);

    function filter() {
        var q = input.value.trim().toLowerCase();
        var shown = 0;
        entries.forEach(function (entry, i) {
            var match = !q || texts[i].indexOf(q) !== -1;
            entry.hidden = !match;
            if (match) shown++;
        });
        for (var g = 0; g < groups.length; g++) {
            groups[g].hidden = !groups[g].querySelector(".term-entry:not([hidden])");
        }
        empty.hidden = shown !== 0;
        count.textContent = q ? "Showing " + shown + " of " + total + " terms" : total + " terms";
    }

    tools.hidden = false;
    input.addEventListener("input", filter);
    filter();
})();
