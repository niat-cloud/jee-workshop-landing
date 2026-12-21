(function () {
  var cfg = window.WORKSHOP || {};

  // ---- values derived from config --------------------------------------
  var values = {
    workshopDate: cfg.workshopDate || "",
    workshopTime: cfg.workshopTime || "",
    closingDate: cfg.closingDate || "",
    recordingAnswer: cfg.recordingAnswer || "",
    daysLeft: "",
    sessionLine: "",
    formTag: "",
    closeLine: ""
  };

  if (cfg.examDate) {
    var exam = new Date(cfg.examDate + "T00:00:00+05:30");
    var days = Math.ceil((exam - new Date()) / 86400000);
    if (days > 0) values.daysLeft = String(days);
  }
  if (values.workshopDate) {
    values.sessionLine = values.workshopDate + (values.workshopTime ? ", " + values.workshopTime + " IST" : "");
    var tag = ["Live once", values.workshopDate];
    if (cfg.seats > 0) tag.push(cfg.seats + " seats");
    values.formTag = tag.join(" · ");
    values.closeLine = [values.workshopDate, values.workshopTime && values.workshopTime + " IST", "Live once", "Free"]
      .filter(Boolean).join(" · ");
  }

  // data-text fills an element when a value exists (otherwise its default
  // text stays); data-if hides an element whose value is empty.
  document.querySelectorAll("[data-text]").forEach(function (el) {
    var v = values[el.getAttribute("data-text")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-if]").forEach(function (el) {
    if (!values[el.getAttribute("data-if")]) el.remove();
  });
  var bar = document.getElementById("urgency");
  if (bar && bar.querySelector(".urgency__row").children.length) bar.hidden = false;

  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- 30-day plan grid ------------------------------------------------
  var mock = [6, 12, 18, 24, 28];
  var rev = [7, 14, 21, 27, 29, 30];
  var grid = document.getElementById("plan-grid");
  for (var d = 1; d <= 30; d++) {
    var li = document.createElement("li");
    li.textContent = d;
    if (mock.indexOf(d) > -1) { li.className = "is-mock"; li.setAttribute("aria-label", "Day " + d + ", mock test"); }
    else if (rev.indexOf(d) > -1) { li.className = "is-rev"; li.setAttribute("aria-label", "Day " + d + ", revision"); }
    grid.appendChild(li);
  }

  // ---- sign-up forms ---------------------------------------------------
  function setError(input, show) {
    var msg = input.parentNode.querySelector(".field__error");
    input.setAttribute("aria-invalid", show ? "true" : "false");
    if (msg) msg.hidden = !show;
  }

  document.querySelectorAll("form[data-signup]").forEach(function (form) {
    var status = form.querySelector("[data-status]");
    var button = form.querySelector("button");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var phone = form.elements.phone;
      var digits = phone.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
      var badName = name.value.trim().length < 2;
      var badPhone = !/^[6-9]\d{9}$/.test(digits);
      setError(name, badName);
      setError(phone, badPhone);
      if (badName || badPhone) { (badName ? name : phone).focus(); return; }

      if (!cfg.formEndpoint) {
        status.textContent = "Sign-ups are not open yet. Please check back soon.";
        status.className = "form__note is-error";
        return;
      }

      button.disabled = true;
      button.textContent = "Reserving…";
      fetch(cfg.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.value.trim(), phone: digits, source: "jee-workshop-landing" })
      }).then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        button.textContent = "Seat reserved";
        status.textContent = "Done. Your joining link will arrive on WhatsApp.";
        status.className = "form__note is-ok";
      }).catch(function () {
        button.disabled = false;
        button.textContent = "Reserve my free seat";
        status.textContent = "That did not go through. Please try again.";
        status.className = "form__note is-error";
      });
    });
  });
})();
