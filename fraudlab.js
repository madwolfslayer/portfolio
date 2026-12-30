/* Fraud Lab: when does reviewing an alert cost more than the fraud it prevents?
   Simulated data only. The page still shows a worked example if this file doesn't run. */

var FraudLab = (function () {
    "use strict";

    var THRESHOLDS = [];
    for (var t = 150; t <= 1000; t += 50) THRESHOLDS.push(t);

    var DEFAULTS = { threshold: 300, capacity: 50, reviewCost: 10, frictionCost: 25, prevention: 100 };

    /* The maths. queues: one list per night, each already in queue order
       (amount high to low, then earlier time). Each item is [amount in cents, isFraud].
       p.prevention is a percentage (0-100). Amounts at or above the threshold are alerts. */
    function simulate(queues, p, allFraudDollars) {
        var cut = Math.round(p.threshold * 100);
        var r = { flagged: 0, reviewed: 0, unreviewed: 0, unreviewedFraud: 0,
                  legitReviewed: 0, fraudReviewed: 0, fraudCentsReviewed: 0 };
        for (var n = 0; n < queues.length; n++) {
            var used = 0;                              /* capacity resets every night */
            var q = queues[n];
            for (var i = 0; i < q.length; i++) {
                var cents = q[i][0], fraud = q[i][1];
                if (cents < cut) continue;
                r.flagged++;
                if (used < p.capacity) {
                    used++;
                    r.reviewed++;
                    if (fraud) { r.fraudReviewed++; r.fraudCentsReviewed += cents; }
                    else r.legitReviewed++;
                } else {
                    r.unreviewed++;                    /* not reviewed: it passes */
                    if (fraud) r.unreviewedFraud++;
                }
            }
        }
        r.fraudDollarsReviewed = r.fraudCentsReviewed / 100;
        r.prevented = r.fraudDollarsReviewed * p.prevention / 100;
        r.reviewCosts = r.reviewed * p.reviewCost;          /* every reviewed alert */
        r.frictionCosts = r.legitReviewed * p.frictionCost; /* only good customers reviewed */
        r.totalCost = r.reviewCosts + r.frictionCosts;
        r.net = r.prevented - r.totalCost;
        r.capture = allFraudDollars > 0 ? r.fraudDollarsReviewed / allFraudDollars : null;
        return r;
    }

    /* Best of the tested thresholds plus doing nothing ($0), under identical assumptions.
       A tie goes to the option with fewer reviews. */
    function recommend(queues, p, allFraudDollars, thresholds) {
        var best = { threshold: null, net: 0, reviewed: 0 };
        var rows = [];
        for (var i = 0; i < thresholds.length; i++) {
            var q = {}; for (var k in p) q[k] = p[k];
            q.threshold = thresholds[i];
            var r = simulate(queues, q, allFraudDollars);
            rows.push({ threshold: thresholds[i], result: r });
            var tie = Math.abs(r.net - best.net) <= 1e-9;
            if (r.net > best.net + 1e-9 || (tie && r.reviewed < best.reviewed)) {
                best = { threshold: thresholds[i], net: r.net, reviewed: r.reviewed };
            }
        }
        return { best: best, rows: rows };
    }

    return { THRESHOLDS: THRESHOLDS, DEFAULTS: DEFAULTS, simulate: simulate, recommend: recommend };
})();

/* ---------- The page ---------- */
(function () {
    "use strict";
    var form = document.getElementById("lab-form");
    var D = window.FRAUD_LAB_DATA;
    if (!form || !D) return;

    var BASELINE = 300;   /* Project 1's rule */
    var money = function (x) {
        var s = Math.abs(x).toLocaleString("en-US", { maximumFractionDigits: 0 });
        return (x < 0 ? "\u2212$" : "$") + s;
    };
    var count = function (x) { return x.toLocaleString("en-US"); };
    var pct = function (x) { return x === null ? "N/A" : (100 * x).toFixed(1) + "%"; };

    function read() {
        var num = function (id, lo, hi) {
            var v = parseFloat(document.getElementById(id).value);
            if (isNaN(v)) v = lo;
            return Math.min(hi, Math.max(lo, v));
        };
        return {
            threshold: num("lab-threshold", 150, 1000),
            capacity: Math.round(num("lab-capacity", 0, 100000)),
            reviewCost: num("lab-review", 0, 100000),
            frictionCost: num("lab-friction", 0, 100000),
            prevention: num("lab-prevention", 0, 100)
        };
    }

    function set(id, text) { document.getElementById(id).textContent = text; }

    function cell(tr, text, isHead) {
        var c = document.createElement(isHead ? "th" : "td");
        if (isHead) c.scope = "row";
        c.textContent = text;
        tr.appendChild(c);
    }

    function compareTable(sel, base, best, p) {
        var body = document.getElementById("lab-compare-body");
        body.textContent = "";
        var bestLabel = best.threshold === null ? "Do nothing" : "$" + best.threshold + "+";
        set("lab-col-sel", "Your choice: $" + p.threshold + "+");
        set("lab-col-best", "Best tested: " + bestLabel);
        var bestR = best.threshold === null ? null : best.result;
        var lines = [
            ["Alerts flagged", "flagged", count],
            ["Alerts reviewed", "reviewed", count],
            ["Alerts not reviewed (they pass)", "unreviewed", count],
            ["Good customers reviewed", "legitReviewed", count],
            ["Frauds reviewed", "fraudReviewed", count],
            ["Fraud dollars reviewed", "fraudDollarsReviewed", money],
            ["Dollar capture (of all fraud dollars)", "capture", pct],
            ["Estimated prevented loss", "prevented", money],
            ["Review costs", "reviewCosts", money],
            ["Customer friction costs", "frictionCosts", money],
            ["Net benefit", "net", money]
        ];
        for (var i = 0; i < lines.length; i++) {
            var tr = document.createElement("tr");
            if (lines[i][1] === "net") tr.className = "highlight";
            cell(tr, lines[i][0], true);
            var f = lines[i][2], k = lines[i][1];
            cell(tr, f(sel[k]));
            cell(tr, f(base[k]));
            cell(tr, bestR ? f(bestR[k]) : (k === "capture" ? "N/A" : f(0)));
            body.appendChild(tr);
        }
    }

    function chart(rows, p, best) {
        var svg = document.getElementById("lab-chart");
        var W = 720, H = 320, L = 74, R = 40, T = 18, B = 46;
        var nets = rows.map(function (r) { return r.result.net; });
        var lo = Math.min(0, Math.min.apply(null, nets)), hi = Math.max(0, Math.max.apply(null, nets));
        var span = hi - lo || 1;
        var step = Math.pow(10, Math.floor(Math.log(span / 4) / Math.LN10));
        [1, 2, 2.5, 5, 10].some(function (m) { if (span / (m * step) <= 5) { step = m * step; return true; } return false; });
        lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
        var x = function (t) { return L + (t - 150) / 850 * (W - L - R); };
        var y = function (v) { return T + (hi - v) / (hi - lo) * (H - T - B); };
        var ns = "http://www.w3.org/2000/svg";
        var el = function (name, attrs, text) {
            var e = document.createElementNS(ns, name);
            for (var a in attrs) e.setAttribute(a, attrs[a]);
            if (text !== undefined) e.textContent = text;
            svg.appendChild(e);
            return e;
        };
        svg.textContent = "";
        svg.setAttribute("viewBox", "0 0 " + W + " " + H);
        for (var v = lo; v <= hi + 1e-6; v += step) {
            el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), "class": Math.abs(v) < 1e-6 ? "lab-zero" : "lab-grid" });
            el("text", { x: L - 8, y: y(v) + 4, "text-anchor": "end", "class": "lab-axis" },
               Math.abs(v) < 1e-6 ? "$0" : (v < 0 ? "\u2212" : "") + "$" + Math.abs(v / 1000).toLocaleString("en-US") + "k");
        }
        for (var t = 200; t <= 1000; t += 200) {
            el("text", { x: x(t), y: H - B + 20, "text-anchor": "middle", "class": "lab-axis" }, "$" + t.toLocaleString("en-US"));
        }
        el("text", { x: (L + W - R) / 2, y: H - 6, "text-anchor": "middle", "class": "lab-axis" }, "Amount threshold (alert at or above)");
        el("text", { x: L, y: y(0) - 6, "class": "lab-axis" }, "Do nothing = $0");
        var d = rows.map(function (r, i) { return (i ? "L" : "M") + x(r.threshold).toFixed(1) + " " + y(r.result.net).toFixed(1); }).join(" ");
        el("path", { d: d, "class": "lab-line" });
        rows.forEach(function (r) {
            var isSel = r.threshold === p.threshold, isBest = r.threshold === best.threshold;
            var c = el("circle", { cx: x(r.threshold), cy: y(r.result.net), r: isSel ? 7 : 4.5,
                                   "class": isSel ? "lab-dot lab-dot-sel" : "lab-dot" });
            var tip = document.createElementNS(ns, "title");
            tip.textContent = "$" + r.threshold + "+: net " + money(r.result.net) + ", " + count(r.result.reviewed) + " reviewed";
            c.appendChild(tip);
            if (isBest) el("text", { x: x(r.threshold), y: y(r.result.net) - 14, "text-anchor": "middle", "class": "lab-note" }, "Best tested");
        });
    }

    function tableOfChart(rows, p) {
        var body = document.getElementById("lab-rows-body");
        body.textContent = "";
        rows.forEach(function (r) {
            var tr = document.createElement("tr");
            if (r.threshold === p.threshold) tr.className = "highlight";
            cell(tr, "$" + r.threshold + "+", true);
            cell(tr, count(r.result.reviewed));
            cell(tr, count(r.result.unreviewed));
            cell(tr, count(r.result.legitReviewed));
            cell(tr, money(r.result.prevented));
            cell(tr, money(r.result.totalCost));
            cell(tr, money(r.result.net));
            body.appendChild(tr);
        });
    }

    function update() {
        var p = read();
        var all = D.all_fraud_dollars;
        var sel = FraudLab.simulate(D.queues, p, all);
        var bp = {}; for (var k in p) bp[k] = p[k]; bp.threshold = BASELINE;
        var base = FraudLab.simulate(D.queues, bp, all);
        var rec = FraudLab.recommend(D.queues, p, all, FraudLab.THRESHOLDS);
        var best = rec.best;
        rec.rows.forEach(function (r) { if (r.threshold === best.threshold) best.result = r.result; });

        set("lab-threshold-out", "$" + p.threshold);
        var bestText = best.threshold === null
            ? "Under these assumptions, no tested threshold beats doing nothing ($0), so the best option is not to review."
            : "Under these assumptions, the best of the tested options is alerting at $" + best.threshold + " and above, for a net benefit of " + money(best.net) + ".";
        var selText = "Your choice, $" + p.threshold + " and above, reviews " + count(sel.reviewed) + " alerts" +
            (sel.unreviewed ? " and lets " + count(sel.unreviewed) + " pass unreviewed (" + count(sel.unreviewedFraud) + " of them fraud)" : "") +
            ", for a net benefit of " + money(sel.net) + ".";
        set("lab-summary", selText + " " + bestText);
        compareTable(sel, base, best, p);
        chart(rec.rows, p, best);
        tableOfChart(rec.rows, p);
    }

    form.addEventListener("input", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); update(); });
    document.getElementById("lab-reset").addEventListener("click", function () {
        var d = FraudLab.DEFAULTS;
        document.getElementById("lab-threshold").value = d.threshold;
        document.getElementById("lab-capacity").value = d.capacity;
        document.getElementById("lab-review").value = d.reviewCost;
        document.getElementById("lab-friction").value = d.frictionCost;
        document.getElementById("lab-prevention").value = d.prevention;
        update();
    });

    form.hidden = false;
    document.getElementById("lab-live").hidden = false;
    document.getElementById("lab-static").hidden = true;
    update();
})();
