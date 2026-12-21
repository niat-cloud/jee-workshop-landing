(function () {
  var cfg = window.WORKSHOP || {};
  var gf = cfg.googleForm || {};
  var form = document.getElementById("register-form");
  var done = document.getElementById("done");
  var status = form.querySelector("[data-status]");
  var button = form.querySelector("button");

  // The same rules the Google Form enforces. A value the form would reject is
  // caught here, because Google does not report a rejection back to this page.
  var rules = {
    name: function (v) { return /^[A-Za-z][A-Za-z .]{1,59}$/.test(v); },
    phone: function (v) { return /^[6-9][0-9]{9}$/.test(v); },
    college: function (v) { return /^[A-Za-z0-9][A-Za-z0-9 .,&'()\/-]{4,149}$/.test(v); },
    city: function (v) { return /^[A-Za-z][A-Za-z .]{1,49}$/.test(v); },
    address: function (v) { return v.length >= 20; },
    standard: function (v) { return v !== ""; },
    stream: function (v) { return v !== ""; }
  };

  function value(key) {
    var v = form.elements[key].value.trim().replace(/\s+/g, " ");
    if (key === "phone") v = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    return v;
  }

  function setError(input, show) {
    var msg = input.parentNode.querySelector(".field__error");
    input.setAttribute("aria-invalid", show ? "true" : "false");
    if (msg) msg.hidden = !show;
  }

  // Carry over the name and number typed on the landing page.
  try {
    var saved = JSON.parse(sessionStorage.getItem("jee-signup") || "null");
    if (saved) {
      if (saved.name) form.elements.name.value = saved.name;
      if (saved.phone) form.elements.phone.value = saved.phone;
      (form.elements.name.value ? form.elements.college : form.elements.name).focus();
    }
  } catch (err) {}

  Object.keys(rules).forEach(function (key) {
    // Once a field has been flagged, clear the flag as soon as it is fixed.
    ["input", "change", "blur"].forEach(function (type) {
      form.elements[key].addEventListener(type, function () {
        if (this.getAttribute("aria-invalid") === "true" && rules[key](value(key))) setError(this, false);
      });
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (window.WORKSHOP_STATE && window.WORKSHOP_STATE.isClosed()) return;

    var firstBad = null;
    var data = {};
    Object.keys(rules).forEach(function (key) {
      data[key] = value(key);
      var bad = !rules[key](data[key]);
      setError(form.elements[key], bad);
      if (bad && !firstBad) firstBad = form.elements[key];
    });
    if (firstBad) { firstBad.focus(); return; }

    if (!gf.action || !gf.fields) {
      status.textContent = "Sign-ups are not open yet. Please check back soon.";
      status.className = "form__note is-error";
      return;
    }

    var body = new URLSearchParams();
    Object.keys(data).forEach(function (key) { body.append(gf.fields[key], data[key]); });
    body.append(gf.fields.slot, gf.slot);

    button.disabled = true;
    button.textContent = "Reserving…";

    // Google Forms does not allow this page to read its reply, so the request
    // is sent "no-cors": it resolves once Google has received it and rejects
    // only when the network fails.
    fetch(gf.action, { method: "POST", mode: "no-cors", body: body }).then(function () {
      try { sessionStorage.removeItem("jee-signup"); } catch (err) {}
      document.getElementById("done-name").textContent = ", " + data.name.split(" ")[0];
      form.hidden = true;
      done.hidden = false;
      done.focus();
      window.scrollTo(0, 0);
    }).catch(function () {
      button.disabled = false;
      button.textContent = "Reserve my free seat";
      status.textContent = "That did not go through. Check your connection and try again.";
      status.className = "form__note is-error";
    });
  });
})();
