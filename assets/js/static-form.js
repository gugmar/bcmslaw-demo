/* Gestione statica del modulo contatti (senza WordPress/PHP) */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var forms = document.querySelectorAll("form.wpcf7-form");
    forms.forEach(function (form) {
      form.removeAttribute("action");
      form.setAttribute("novalidate", "novalidate");

      // Rimuovi campi hidden tipici di Contact Form 7 WordPress
      form.querySelectorAll('input[type="hidden"][name^="_wpcf7"]').forEach(function (el) {
        el.remove();
      });

      var isEn = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
                 window.location.pathname.indexOf("/en/") === 0;

      // Assicurati che il pulsante di invio sia abilitato quando la casella privacy è selezionata
      var submitBtn = form.querySelector('input[type="submit"], button[type="submit"]');
      var acceptance = form.querySelector('input[type="checkbox"][name*="acceptance"], .wpcf7-acceptance input[type="checkbox"]');
      function syncSubmit() {
        if (submitBtn && acceptance) {
          submitBtn.disabled = !acceptance.checked;
        }
      }
      if (acceptance) {
        acceptance.addEventListener("change", syncSubmit);
        syncSubmit();
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        // Pulisci avvisi precedenti
        form.querySelectorAll(".wpcf7-not-valid-tip").forEach(function (el) { el.remove(); });
        form.querySelectorAll(".wpcf7-not-valid").forEach(function (el) { el.classList.remove("wpcf7-not-valid"); });

        var output = form.querySelector(".wpcf7-response-output");
        if (!output) {
          output = document.createElement("div");
          output.className = "wpcf7-response-output";
          form.appendChild(output);
        }

        var valid = true;
        var required = form.querySelectorAll("[aria-required='true'], .wpcf7-validates-as-required");
        required.forEach(function (field) {
          var val = (field.value || "").trim();
          var fieldOk = val.length > 0;
          if (fieldOk && (field.type === "email" || field.classList.contains("wpcf7-validates-as-email"))) {
            fieldOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          }
          if (!fieldOk) {
            valid = false;
            field.classList.add("wpcf7-not-valid");
            var tip = document.createElement("span");
            tip.className = "wpcf7-not-valid-tip";
            tip.setAttribute("role", "alert");
            tip.textContent = isEn ? "The field is required." : "Il campo è obbligatorio.";
            field.parentNode.appendChild(tip);
          }
        });

        if (acceptance && !acceptance.checked) {
          valid = false;
        }

        if (!valid) {
          output.className = "wpcf7-response-output wpcf7-validation-errors";
          output.style.display = "block";
          output.textContent = isEn
            ? "One or more fields have an error. Please check and try again."
            : "Uno o più campi hanno un errore. Si prega di verificare e riprovare.";
          return;
        }

        // Raccolta campi per invio statico (mailto o endpoint esterno configurabile)
        var endpoint = form.getAttribute("data-static-endpoint") || "";
        var fd = new FormData(form);
        var lines = [];
        fd.forEach(function (v, k) {
          if (k && v) lines.push(k + ": " + v);
        });

        if (endpoint) {
          fetch(endpoint, { method: "POST", body: fd, headers: { "Accept": "application/json" } })
            .then(function (r) {
              if (!r.ok) throw new Error("HTTP " + r.status);
              output.className = "wpcf7-response-output wpcf7-mail-sent-ok";
              output.style.display = "block";
              output.textContent = isEn
                ? "Thank you for your message. It has been sent."
                : "Grazie per il tuo messaggio. È stato inviato.";
              form.reset();
              syncSubmit();
            })
            .catch(function () {
              output.className = "wpcf7-response-output wpcf7-mail-sent-ng";
              output.style.display = "block";
              output.textContent = isEn
                ? "There was an error trying to send your message. Please write to info@bcmslaw.it."
                : "Si è verificato un errore durante l'invio. Si prega di scrivere a info@bcmslaw.it.";
            });
        } else {
          var subject = encodeURIComponent(isEn ? "Contact request from bcmslaw.it" : "Richiesta di contatto da bcmslaw.it");
          var body = encodeURIComponent(lines.join("\n"));
          window.location.href = "mailto:info@bcmslaw.it?subject=" + subject + "&body=" + body;
          output.className = "wpcf7-response-output wpcf7-mail-sent-ok";
          output.style.display = "block";
          output.textContent = isEn
            ? "Your email client has been opened to send the message to info@bcmslaw.it."
            : "È stato aperto il client di posta per inviare il messaggio a info@bcmslaw.it.";
        }
      });
    });
  });
})();
