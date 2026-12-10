// Cookie consent and Google Analytics. Nothing loads, and no banner shows, until GA_ID is set.
// Choice is kept in localStorage ("p13-consent" = "yes" | "no"), so the banner itself sets no cookie.
(function () {
  "use strict";
  var GA_ID = "G-QX2LK1FZEG"; // Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX"
  var GTM_ID = "GTM-56XJF9RK"; // Google Tag Manager container, loaded with GA only after consent
  if (!GA_ID) return;

  var KEY = "p13-consent";
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  function loadGA() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    if (GTM_ID) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      var t = document.createElement("script");
      t.async = true;
      t.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(GTM_ID);
      document.head.appendChild(t);
    }
  }

  function clearGA() {
    // Remove Google Analytics cookies after someone withdraws consent.
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^_ga/.test(n)) {
        ["", "; domain=.peak13.co.uk", "; domain=" + location.hostname].forEach(function (d) {
          document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
        });
      }
    });
  }

  function banner(focus) {
    if (document.getElementById("cookie-banner")) return;
    var b = document.createElement("div");
    b.id = "cookie-banner";
    b.setAttribute("role", "region");
    b.setAttribute("aria-label", "Cookie choice");
    b.innerHTML =
      '<p>We would like to use Google Analytics cookies to see how people use this site. They are off unless you accept. <a href="/privacy.html#cookies">Privacy notice</a></p>' +
      '<div class="cb-btns"><button type="button" data-c="no">Reject</button><button type="button" data-c="yes">Accept</button></div>';
    b.addEventListener("click", function (e) {
      var v = e.target && e.target.getAttribute("data-c");
      if (!v) return;
      var was = get();
      set(v);
      b.remove();
      if (v === "yes") loadGA();
      else { clearGA(); if (was === "yes") location.reload(); }
    });
    document.body.appendChild(b);
    var first = b.querySelector("button");
    if (focus && first) first.focus({ preventScroll: true });
  }

  function init() {
    var c = get();
    if (c === "yes") loadGA();
    else if (c !== "no") banner();
    var link = document.getElementById("cookie-settings");
    if (link) {
      link.hidden = false;
      link.addEventListener("click", function (e) { e.preventDefault(); banner(true); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
