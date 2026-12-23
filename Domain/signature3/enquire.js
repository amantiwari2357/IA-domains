/**
 * Signature Domain — enquiry popup + sticky button.
 * Saves lead via Investors Avenue API; email is sent by backend (Resend).
 */
(function () {
  var API =
    window.ENQUIRE_API ||
    "http://127.0.0.1:8000/api/public/pre_inquiry/";
  var SOURCE = window.ENQUIRE_SOURCE || "signature_domain_popup";
  var POPUP_KEY = "sg_enquire_shown";

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function buildUi() {
    if (qs("#sg-enquire-root")) return;

    var root = document.createElement("div");
    root.id = "sg-enquire-root";
    root.innerHTML =
      '<button type="button" class="sg-sticky-enquire" id="sg-sticky-enquire" aria-label="Enquire now">' +
      '<span class="sg-sticky-enquire__label">ENQUIRE NOW</span>' +
      "</button>" +
      '<div class="sg-modal" id="sg-enquire-modal" hidden>' +
      '  <div class="sg-modal__backdrop" data-close></div>' +
      '  <div class="sg-modal__panel" role="dialog" aria-modal="true" aria-labelledby="sg-enquire-title">' +
      '    <button type="button" class="sg-modal__close" data-close aria-label="Close">×</button>' +
      '    <div class="sg-modal__head">' +
      '      <p class="sg-modal__eyebrow">Signature Global</p>' +
      '      <h2 id="sg-enquire-title">Get a callback</h2>' +
      '      <p class="sg-modal__lead">Share your name and mobile. Our advisor will call you shortly.</p>' +
      "    </div>" +
      '    <form class="sg-enquire-form" id="sg-enquire-form">' +
      '      <label class="sg-field"><span>Full name</span>' +
      '        <input name="name" type="text" required autocomplete="name" placeholder="Your name" />' +
      "      </label>" +
      '      <label class="sg-field"><span>Mobile number</span>' +
      '        <input name="phone" type="tel" required autocomplete="tel" inputmode="numeric" pattern="[0-9]{10}" maxlength="10" placeholder="10-digit mobile" />' +
      "      </label>" +
      '      <button type="submit" class="sg-submit" id="sg-enquire-submit">Submit enquiry</button>' +
      '      <p class="sg-form-msg" id="sg-enquire-msg" hidden></p>' +
      "    </form>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(root);
  }

  function setStickyVisible(visible) {
    var sticky = qs("#sg-sticky-enquire");
    if (!sticky) return;
    sticky.classList.toggle("is-hidden", !visible);
    sticky.setAttribute("aria-hidden", visible ? "false" : "true");
  }

  function openModal() {
    var modal = qs("#sg-enquire-modal");
    if (!modal) return;
    modal.hidden = false;
    setStickyVisible(false);
    document.body.style.overflow = "hidden";
    var name = qs('input[name="name"]', modal);
    if (name) setTimeout(function () { name.focus(); }, 50);
  }

  function closeModal() {
    var modal = qs("#sg-enquire-modal");
    if (!modal) return;
    modal.hidden = true;
    setStickyVisible(true);
    document.body.style.overflow = "";
  }

  function setMsg(text, ok) {
    var el = qs("#sg-enquire-msg");
    if (!el) return;
    el.hidden = !text;
    el.textContent = text || "";
    el.classList.toggle("is-ok", !!ok);
    el.classList.toggle("is-err", !ok && !!text);
  }

  function bind() {
    var sticky = qs("#sg-sticky-enquire");
    var modal = qs("#sg-enquire-modal");
    var form = qs("#sg-enquire-form");
    if (sticky) sticky.addEventListener("click", openModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target && e.target.hasAttribute("data-close")) closeModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var name = String(fd.get("name") || "").trim();
        var phone = String(fd.get("phone") || "").replace(/\D/g, "");
        if (phone.length !== 10) {
          setMsg("Enter a valid 10-digit mobile number.", false);
          return;
        }
        var btn = qs("#sg-enquire-submit");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "Sending…";
        }
        setMsg("", false);

        fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: name,
            phone: phone,
            email: "",
            page_url: window.location.href,
            source: window.location.hostname || SOURCE,
          }),
        })
          .then(function (res) {
            return res.json().then(function (data) {
              return { ok: res.ok, data: data };
            });
          })
          .then(function (result) {
            if (!result.ok) {
              throw new Error(
                (result.data && (result.data.message || result.data.detail)) ||
                  "Could not submit enquiry"
              );
            }
            setMsg("Thank you. We will call you shortly.", true);
            form.reset();
            try {
              localStorage.setItem(POPUP_KEY, String(Date.now()));
            } catch (err) {}
            setTimeout(closeModal, 1400);
          })
          .catch(function (err) {
            setMsg(
              (err && err.message) ||
                "Network error. Start the API on :8000 or try again.",
              false
            );
          })
          .finally(function () {
            if (btn) {
              btn.disabled = false;
              btn.textContent = "Submit enquiry";
            }
          });
      });
    }
  }

  function init() {
    buildUi();
    bind();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
