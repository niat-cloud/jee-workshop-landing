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

  // Time until registration closes as a ticking clock, e.g. "47:12:08",
  // or "" once it has closed.
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function timeLeft(now) {
    if (!closes) return "";
    var secs = Math.floor((closes - now) / 1000);
    if (secs <= 0) return "";
    return pad(Math.floor(secs / 3600)) + ":" + pad(Math.floor(secs / 60) % 60) + ":" + pad(secs % 60);
  }

  // Same countdown, spelled out: "01d : 08h : 33m : 21s".
  function timeLeftLong(now) {
    if (!closes) return "";
    var secs = Math.floor((closes - now) / 1000);
    if (secs <= 0) return "";
    return pad(Math.floor(secs / 86400)) + "d : " + pad(Math.floor(secs / 3600) % 24) + "h : " + pad(Math.floor(secs / 60) % 60) + "m : " + pad(secs % 60) + "s";
  }

  function compute() {
    var now = new Date();
    var sp = cfg.speaker || {};
    var v = { recordingAnswer: cfg.recordingAnswer || "", cantAttendAnswer: cfg.cantAttendAnswer || "", platform: cfg.platform || "", seatsLine: cfg.seats > 0 ? "Limited to " + cfg.seats + " seats" : "",
      speakerName: sp.name || "", speakerCollege: [sp.iit, sp.branch].filter(Boolean).join(" · "), speakerRank: sp.rank || "", speakerRole: sp.role || "", workshopDate: "", workshopTime: "", sessionLine: "", daysLeft: "", timeLeft: timeLeft(now), timeLeftLong: timeLeftLong(now), formTag: "", closeLine: "", slotLine: "", doneLine: "" };
    closed = !!closes && now >= closes;
    if (start) {
      v.workshopDate = fmt(start, { weekday: "short", day: "numeric", month: "short" });
      v.workshopTime = fmt(start, { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
      v.sessionLine = v.workshopDate + ", " + v.workshopTime + " IST";
      v.closeLine = [v.sessionLine, "Live once", "Free"].join(" · ");
      v.slotLine = v.sessionLine;
      v.doneLine = "See you on " + v.workshopDate + " at " + v.workshopTime + " IST. The joining link will arrive on WhatsApp.";
    }
    if (cfg.examDate) {
      var days = Math.ceil((new Date(cfg.examDate + "T00:00:00+05:30") - now) / 86400000);
      if (days > 0) v.daysLeft = String(days);
    }
    if (closed) v.formTag = "Registration closed";
    else if (v.timeLeft) v.formTag = "Closes in " + v.timeLeft + (cfg.seats > 0 ? " · " + cfg.seats + " seats" : "");
    return v;
  }

  // data-text fills an element when a value exists (otherwise its default
  // text stays); data-if hides an element whose value is empty.
  function render() {
    var values = compute();
    document.querySelectorAll("[data-text]").forEach(function (el) {
      var v = values[el.getAttribute("data-text")];
      if (v && el.textContent !== v) el.textContent = v;
    });
    document.querySelectorAll("[data-if]").forEach(function (el) {
      el.hidden = !values[el.getAttribute("data-if")];
    });
    document.querySelectorAll("form[data-signup] button, form[data-register] button").forEach(function (btn) {
      if (closed) { btn.disabled = true; btn.textContent = "Registration closed"; }
    });
  }
  window.WORKSHOP_STATE = { isClosed: function () { return closed; } };
  render();
  setInterval(render, 1000);

  // ---- speaker photo and footer contact, both from config ---------------
  var photo = document.getElementById("speaker-photo");
  if (photo && cfg.speaker && cfg.speaker.photo) {
    photo.src = cfg.speaker.photo;
    photo.alt = cfg.speaker.name || "";
    photo.hidden = false;
  }
  var contact = document.getElementById("contact");
  var ct = cfg.contact || {};
  if (contact) {
    var links = [];
    if (/^[0-9]{10,13}$/.test(ct.whatsapp || "")) links.push(["https://wa.me/" + ct.whatsapp, "WhatsApp us"]);
    if (ct.email) links.push(["mailto:" + ct.email, ct.email]);
    ["instagram", "youtube", "linkedin"].forEach(function (k) {
      if (/^https:\/\//.test(ct[k] || "")) links.push([ct[k], k.charAt(0).toUpperCase() + k.slice(1)]);
    });
    links.forEach(function (l) {
      var a = document.createElement("a");
      a.href = l[0]; a.textContent = l[1];
      contact.appendChild(a);
    });
    contact.hidden = !links.length;
  }

  // "Invite friends" opens WhatsApp with a ready message and this page's link.
  var invite = document.getElementById("invite");
  if (invite) {
    var when = start ? " on " + compute().sessionLine : "";
    var msg = "Free 1-hour JEE webinar with an IITian" + when + ". I am joining. Reserve your free seat: " + location.href.split("#")[0];
    invite.href = "https://wa.me/?text=" + encodeURIComponent(msg);
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---- 30-day plan grid ------------------------------------------------
  var mock = [6, 12, 18, 24, 28];
  var rev = [7, 13, 19, 25, 29, 30];
  var grid = document.getElementById("plan-grid");
  for (var d = 1; grid && d <= 30; d++) {
    var li = document.createElement("li");
    li.style.setProperty("--i", d - 1);
    li.textContent = d;
    if (mock.indexOf(d) > -1) { li.className = "is-mock"; li.setAttribute("aria-label", "Day " + d + ", mock test"); }
    else if (rev.indexOf(d) > -1) { li.className = "is-rev"; li.setAttribute("aria-label", "Day " + d + ", fix mistakes"); }
    grid.appendChild(li);
  }
  // Play the plan animation when the card scrolls into view.
  var plan = grid && grid.parentNode;
  if (plan && "IntersectionObserver" in window) {
    plan.classList.add("is-waiting");
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      plan.classList.remove("is-waiting");
      plan.classList.add("is-live");
      seen.disconnect();
    }, { threshold: 0.4 });
    seen.observe(plan);
  }

  // ---- sign-up forms (landing page) ------------------------------------
  // The two short forms collect name and number, then hand over to
  // register.html, which asks the remaining questions and saves everything.
  // Closing call to action: play its entrance when it scrolls into view,
  // and let a soft light follow the pointer across the panel.
  var reveals = document.querySelectorAll("[data-reveal]");
  if (reveals.length) {
    document.documentElement.classList.add("js");
    reveals.forEach(function (el) {
      if (!("IntersectionObserver" in window)) { el.classList.add("is-in"); return; }
      var seen = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { el.classList.add("is-in"); seen.disconnect(); }
      }, { threshold: 0.25 });
      seen.observe(el);
    });
  }
  var cta = document.querySelector(".cta__panel");
  if (cta) {
    cta.addEventListener("pointermove", function (e) {
      var r = cta.getBoundingClientRect();
      cta.style.setProperty("--mx", (e.clientX - r.left) + "px");
      cta.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  }

  function setError(input, show) {
    var msg = input.parentNode.querySelector(".field__error");
    input.setAttribute("aria-invalid", show ? "true" : "false");
    if (msg) msg.hidden = !show;
  }

  document.querySelectorAll("form[data-signup]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (closed) return;
      var name = form.elements.name;
      var phone = form.elements.phone;
      var digits = phone.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
      var badName = !/^[A-Za-z][A-Za-z .]{1,59}$/.test(name.value.trim());
      var badPhone = !/^[6-9]\d{9}$/.test(digits);
      setError(name, badName);
      setError(phone, badPhone);
      if (badName || badPhone) { (badName ? name : phone).focus(); return; }
      try { sessionStorage.setItem("jee-signup", JSON.stringify({ name: name.value.trim(), phone: digits })); } catch (err) {}
      window.location.href = "register.html";
    });
  });
})();
