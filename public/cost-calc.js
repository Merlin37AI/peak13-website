// Admin cost calculator page. Runs in the browser only; nothing is sent or stored.
(function () {
  "use strict";
  var form = document.getElementById("costcalc");
  if (!form) return;
  var rate = document.getElementById("ccRate"), total = document.getElementById("ccTotal"), hrs = document.getElementById("ccHours");
  var rows = form.querySelectorAll("[data-row]");
  var gbp = function (n) { return "£" + Math.round(n).toLocaleString("en-GB"); };
  var num = function (el) { var v = parseFloat(el.value); return v > 0 ? v : 0; };

  function calc() {
    var r = num(rate), hours = 0;
    rows.forEach(function (row) {
      var h = num(row.querySelector("input"));
      hours += h;
      row.querySelector("output").textContent = r && h ? gbp(h * r * 52) : "";
    });
    if (!r || !hours) { total.className = "empty"; total.textContent = "Add your hourly cost and at least one job"; hrs.textContent = ""; return; }
    total.className = "";
    total.textContent = gbp(hours * r * 52);
    hrs.textContent = Math.round(hours * 52).toLocaleString("en-GB") + " hours a year";
  }
  form.addEventListener("input", calc);
})();
