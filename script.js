(function () {
  var cfg = window.WORKSHOP || {};

  // ---- values derived from config --------------------------------------
  var IST = "Asia/Kolkata";
  var start = cfg.workshopStart ? new Date(cfg.workshopStart) : null;
  if (start && isNaN(start)) start = null;
  var closes = cfg.registrationCloses ? new Date(cfg.registrationCloses) : start;
  if (closes && isNaN(closes)) closes = start;
  var closed = false;

  function fmt(date, opts) {
    opts.timeZone = IST;
    return new Intl.DateTimeFormat("en-IN", opts).format(date);
  }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }

  // "41 hours", "25 minutes", or "" once registration has closed.
  function timeLeft(now) {
    if (!closes) return "";
    var mins = Math.floor((closes - now) / 60000);
    if (mins <= 0) return "";
    if (mins < 60) return plural(mins, "minute");
    var hours = Math.floor(mins / 60);
    return hours <= 99 ? plural(hours, "hour") : plural(Math.floor(hours / 24), "day");
  }

  function compute() {
    var now = new Date();
    var v = { recordingAnswer: cfg.recordingAnswer || "", workshopDate: "", workshopTime: "", sessionLine: "", daysLeft: "", timeLeft: timeLeft(now), formTag: "", closeLine: "" };
    closed = !!closes && now >= closes;
    if (start) {
      v.workshopDate = fmt(start, { weekday: "short", day: "numeric", month: "short" });
      v.workshopTime = fmt(start, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
      v.sessionLine = v.workshopDate + ", " + v.workshopTime + " IST";
      v.closeLine = [v.sessionLine, "Live once", "Free"].join(" · ");
    }
    if (cfg.examDate) {
      var days = Math.ceil((new Date(cfg.examDate + "T00:00:00+05:30") - now) / 86400000);
      if (days > 0) v.daysLeft = String(days);
    }
    if (closed) v.formTag = "Registration closed";
    else if (v.timeLeft) v.formTag = v.timeLeft + " left to register" + (cfg.seats > 0 ? " · " + cfg.seats + " seats" : "");
    return v;
  }

  // data-text fills an element when a value exists (otherwise its default
  // text stays); data-if hides an element whose value is empty.
  function render() {
    var values = compute();
    document.querySelectorAll("[data-text]").forEach(function (el) {
      var v = values[el.getAttribute("data-text")];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-if]").forEach(function (el) {
      el.hidden = !values[el.getAttribute("data-if")];
    });
    var bar = document.getElementById("urgency");
    bar.hidden = !bar.querySelector(".urgency__row > :not([hidden])");
    document.querySelectorAll("form[data-signup] button").forEach(function (btn) {
      if (closed) { btn.disabled = true; btn.textContent = "Registration closed"; }
    });
  }
  render();
  setInterval(render, 30000);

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
      if (closed) return;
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
