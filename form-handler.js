(function () {
  function getUtmSource() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("utm_source")) return params.get("utm_source");
    try {
      var stored = JSON.parse(sessionStorage.getItem("qm_utm") || "{}");
      return stored.utm_source || "";
    } catch (e) {
      return "";
    }
  }

  function initQuoteForm() {
    var form = document.getElementById("quote-form");
    if (!form) return;

    var statusEl = document.getElementById("quote-form-status");
    var submitBtn = form.querySelector(".form-submit");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements["name"].value.trim();
      var email = form.elements["email"].value.trim();
      var phone = form.elements["phone"].value.trim();

      if (!name || (!email && !phone)) {
        showStatus("Please enter your name and either a phone number or email.", "error");
        return;
      }

      var payload = {
        name: name,
        company: form.elements["company"].value.trim(),
        phone: phone,
        email: email,
        address: form.elements["address"].value.trim(),
        sqft: form.elements["sqft"].value.trim(),
        service: form.elements["service"].value,
        notes: form.elements["notes"].value.trim(),
        utm_source: getUtmSource(),
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Submission failed");
          return response.json();
        })
        .then(function () {
          showStatus("Thanks — your request has been received. We'll follow up by the next business day.", "success");
          form.reset();
        })
        .catch(function () {
          showStatus("Something went wrong submitting your request. Please call (866) 958-8773 or try again.", "error");
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Quote Request";
        });
    });

    function showStatus(message, type) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.className = "form-status is-visible is-" + type;
    }
  }

  document.addEventListener("DOMContentLoaded", initQuoteForm);
})();
