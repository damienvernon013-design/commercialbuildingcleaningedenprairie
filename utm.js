(function () {
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  var STORAGE_KEY = "qm_utm";

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var hasUtm = UTM_KEYS.some(function (key) {
      return params.has(key);
    });
    if (!hasUtm) return;

    var stored = {};
    UTM_KEYS.forEach(function (key) {
      if (params.has(key)) stored[key] = params.get(key);
    });
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch (e) {}
  }

  function getStoredUtm() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function appendUtmToQuoteLinks() {
    var stored = getStoredUtm();
    if (!stored.utm_source) return;

    var links = document.querySelectorAll('a[href^="/request-a-quote/"]');
    links.forEach(function (link) {
      var url = new URL(link.href, window.location.origin);
      if (!url.searchParams.has("utm_source")) {
        url.searchParams.set("utm_source", stored.utm_source);
      }
      link.href = url.pathname + url.search;
    });

    var homeForm = document.querySelector('form[action="/request-a-quote/"]');
    if (homeForm && !homeForm.querySelector('input[name="utm_source"]')) {
      var hidden = document.createElement("input");
      hidden.type = "hidden";
      hidden.name = "utm_source";
      hidden.value = stored.utm_source;
      homeForm.appendChild(hidden);
    }
  }

  captureUtm();
  document.addEventListener("DOMContentLoaded", appendUtmToQuoteLinks);
})();
