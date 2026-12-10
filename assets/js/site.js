/* ==========================================================================
   Stagstone Protection — site script
   --------------------------------------------------------------------------
   EDIT HERE: contact details, navigation and site-wide settings.
   Every page picks these up automatically (header, footer, contact links).
   ========================================================================== */
const SITE = {
  company: "Stagstone Protection Ltd",
  shortName: "Stagstone",
  tagline: "Discreet protective security and estate support for private clients.",
  phone: "", // leave blank to hide the phone number across the site

  email: "scott@stagstoneprotection.com",
  website: "stagstoneprotection.com",

  // Shown in the footer. Add the registered company number and office once confirmed.
  companyNumber: "",
  registeredOffice: "",

  // Set to true to show a "Preview — for review" badge on every page.
  preview: false,

  nav: [
    { id: "home", label: "Home", href: "" },
    { id: "experience", label: "Experience", href: "experience/" },
    { id: "estate", label: "Estate Management", href: "estate-management/" },
    { id: "rst-cpo", label: "RST & CPO", href: "rst-cpo/" },
    { id: "about", label: "About", href: "about/" },
    { id: "contact", label: "Contact", href: "contact/" },
  ],
};

/* ---------- Nothing below normally needs editing ---------- */
(function () {
  const doc = document.documentElement;
  doc.classList.add("js");
  const root = doc.dataset.root || "";
  const page = doc.dataset.page || "";
  const telHref = "tel:" + SITE.phone.replace(/[^\d+]/g, "");
  const year = new Date().getFullYear();

  const arrow = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M1 7h12M8 2l5 5-5 5"/></svg>';
  const brand = (extraClass) => `
    <a class="brand ${extraClass || ""}" href="${root || "./"}" aria-label="${SITE.company} home page">
      <img class="brand__mark" src="${root}assets/img/stagstone-mark-light.png" alt="" width="210" height="258">
      <span class="brand__text"><span class="brand__name">STAGSTONE</span><span class="brand__sub">PROTECTION</span></span>
    </a>`;

  const navItems = SITE.nav
    .map((n) => `<li><a href="${root}${n.href || ""}"${n.id === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`)
    .join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="site-header__inner">
      ${brand()}
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        <span></span><span></span><span></span><span class="visually-hidden">Menu</span>
      </button>
      <nav class="primary-nav" id="primary-nav" aria-label="Main">
        <ul>${navItems}</ul>
      </nav>
    </div>`;
  document.body.prepend(header);

  const skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#main";
  skip.textContent = "Skip to content";
  document.body.prepend(skip);

  const legalBits = [SITE.company];
  if (SITE.companyNumber) legalBits.push("Company No. " + SITE.companyNumber);
  if (SITE.registeredOffice) legalBits.push("Registered office: " + SITE.registeredOffice);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          ${brand()}
          <p>${SITE.tagline} Every enquiry is handled in confidence.</p>
        </div>
        <div>
          <span class="footer-title">Explore</span>
          <ul class="footer-links">${SITE.nav.map((n) => `<li><a href="${root}${n.href}">${n.label}</a></li>`).join("")}</ul>
        </div>
        <div>
          <span class="footer-title">Contact</span>
          <ul class="footer-links">
            ${SITE.phone ? `<li><a href="${telHref}">${SITE.phone}</a></li>` : ""}
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="${root}contact/">Arrange a confidential conversation</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-legal">&copy; ${year} ${legalBits.join(" · ")}. References to Royal protection describe the professional experience of our founder. ${SITE.company} is an independent company and is not endorsed by, or affiliated with, the Royal Household.</p>
        <p><a href="${root}privacy/">Privacy notice</a></p>
      </div>
    </div>`;
  document.body.append(footer);

  if (SITE.preview) {
    const badge = document.createElement("div");
    badge.className = "preview-badge";
    badge.textContent = "Preview — for review";
    document.body.append(badge);
  }

  // Contact bindings: <a data-contact="phone|email"></a>
  document.querySelectorAll("[data-contact]").forEach((el) => {
    const type = el.dataset.contact;
    if (type === "phone") {
      if (!SITE.phone) { (el.closest("li") || el).remove(); return; }
      el.href = telHref; el.textContent = SITE.phone;
    }
    if (type === "email") { el.href = "mailto:" + SITE.email; el.textContent = SITE.email; }
    if (type === "website") { el.href = "https://" + SITE.website; el.textContent = SITE.website; }
  });

  // Inject arrow icons into buttons: <a class="btn"><span class="btn__label">..</span></a>
  document.querySelectorAll(".btn").forEach((btn) => {
    if (!btn.querySelector(".btn__icon")) btn.insertAdjacentHTML("beforeend", `<span class="btn__icon" aria-hidden="true">${arrow}</span>`);
  });
  document.querySelectorAll(".link-arrow").forEach((l) => {
    if (!l.querySelector("svg")) l.insertAdjacentHTML("beforeend", arrow);
  });

  // Header state on scroll
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile navigation
  const toggle = header.querySelector(".nav-toggle");
  const setNav = (open) => {
    doc.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setNav(!doc.classList.contains("nav-open")));
  header.querySelectorAll(".primary-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  // Reveal on scroll + count-up stats
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countUp = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion || isNaN(target)) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const dur = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  // Enquiry form. Submissions go to Netlify Forms. The old GitHub Pages copy of the site
  // cannot receive form posts, so there it falls back to opening the visitor's email app.
  const form = document.querySelector("[data-enquiry-form]");
  if (form) {
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const label = button.querySelector(".btn__label");
    const idleLabel = label.textContent;
    const useNetlify = !/\.github\.io$/i.test(location.hostname);
    const fields = Array.from(form.querySelectorAll("input, select, textarea"))
      .filter((f) => f.type !== "hidden" && !f.closest(".hp-field"));
    const messages = {
      name: "Please enter your name.",
      email: "Please enter your email address so we can reply.",
      message: "Please tell us briefly how we can help.",
    };

    const showError = (field, text) => {
      const error = document.getElementById(field.id + "-error");
      if (text) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
      if (error) { error.textContent = text; error.hidden = !text; }
    };
    const validate = (field) => {
      field.value = field.tagName === "SELECT" ? field.value : field.value.replace(/^\s+$/, "");
      let text = "";
      if (field.validity.valueMissing) text = messages[field.name] || "This field is required.";
      else if (field.validity.typeMismatch && field.type === "email") text = "Please enter a valid email address, for example name@example.com.";
      else if (!field.validity.valid) text = field.validationMessage;
      showError(field, text);
      return !text;
    };
    const setStatus = (text, kind) => {
      status.textContent = text;
      status.className = "form-status" + (kind ? " form-status--" + kind : "");
    };
    const setBusy = (busy) => {
      button.disabled = busy;
      if (busy) button.setAttribute("aria-busy", "true");
      else button.removeAttribute("aria-busy");
      label.textContent = busy ? "Sending…" : idleLabel;
    };

    fields.forEach((field) => {
      field.addEventListener("blur", () => { if (field.value || field.hasAttribute("aria-invalid")) validate(field); });
      field.addEventListener("input", () => { if (field.hasAttribute("aria-invalid")) validate(field); });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      const invalid = fields.filter((f) => !validate(f));
      if (invalid.length) {
        setStatus("Please check the highlighted fields and try again.", "error");
        invalid[0].focus();
        return;
      }
      const data = new FormData(form);

      if (!useNetlify) {
        const body = [
          "Name: " + data.get("name"),
          "Email: " + data.get("email"),
          "Telephone: " + (data.get("phone") || "Not given"),
          "Organisation: " + (data.get("organisation") || "Not given"),
          "Service: " + (data.get("service") || "Not given"),
          "Preferred contact: " + data.get("preferred"),
          "",
          data.get("message"),
        ].join("\n");
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
        setStatus("Your email app should now open with your message ready to send.");
        return;
      }

      setBusy(true);
      setStatus("Sending your enquiry…");
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString(),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        setStatus("Thank you for contacting Stagstone Protection. Your enquiry has been received and a member of our team will be in touch shortly.", "success");
      } catch {
        setStatus("Sorry, your enquiry could not be sent. Please check your connection and try again, or email us at " + SITE.email + ".", "error");
      } finally {
        clearTimeout(timer);
        setBusy(false);
        status.focus();
      }
    });
  }
})();
