(function() {
  var q = new URLSearchParams(location.search), test = false;
  try {
    sessionStorage.removeItem("gramofon-ag");
  } catch (e) {
  }
  if (q.has("test")) {
    q.delete("test");
    var kalan = q.toString();
    history.replaceState(history.state, "", location.pathname + (kalan ? "?" + kalan : "") + location.hash);
  }
  window.GramofonAg = {
    test,
    api: "https://api.heylogram.com/" + (test ? "gramofon-test" : "gramofon"),
    onek: test ? "bchtest" : "bitcoincash",
    anahtar: function(k) {
      return test ? k + "-test" : k;
    }
  };
  var h = new URLSearchParams(location.hash.slice(1));
  if (h.get("state") && (h.get("code") || h.get("error"))) {
    var d = { kod: h.get("code") || "", durum: h.get("state"), hata: h.get("error") || "" };
    history.replaceState(history.state, "", location.pathname + location.search);
    try {
      localStorage.setItem("gramofon-audius-donus", JSON.stringify(d));
    } catch (e) {
    }
    try {
      if (window.opener && window.opener !== window) {
        window.opener.postMessage({ gramofonAudius: d }, location.origin);
        window.close();
      }
    } catch (e) {
    }
  }
})();
