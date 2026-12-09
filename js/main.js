(function () {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const clamp = (n) => Math.max(0, Math.min(1, n));

  /* ---------- helpers ---------- */
  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    node.append(...kids.filter((k) => k !== null && k !== undefined));
    return node;
  };
  const icon = (name) => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#i-" + name);
    svg.append(use);
    return svg;
  };
  const reveal = (node, i, type = "") => {
    node.setAttribute("data-reveal", type);
    node.style.setProperty("--d", (i % 4) * 0.1 + "s");
    return node;
  };
  // photo with an initials fallback when the file is missing
  const person = (src, name) => {
    const img = el("img", { alt: name, loading: "lazy" });
    img.addEventListener("error", () => {
      const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2);
      img.replaceWith(el("span", { class: "initials", role: "img", "aria-label": name }, initials));
    });
    img.src = src;
    return img;
  };
  const meter = (percent) => {
    const m = el("div", { class: "meter" }, el("i"));
    m.firstChild.style.setProperty("--w", percent + "%");
    return m;
  };

  /* ---------- marquee and stats ---------- */
  const track = $(".marquee .track");
  // four identical sets: the CSS animation moves exactly half, so the loop has no seam
  for (let copy = 0; copy < 4; copy++) {
    SITE.subjects.forEach((s) => track.append(el("span", {}, `${s.name} / ${s.hindi}`), el("i")));
  }

  SITE.stats.forEach((s, i) => {
    $("#stats").append(reveal(el("li", {},
      el("b", {}, el("span", { "data-count": s.value }, s.value.toLocaleString("en-IN")), s.suffix), s.label), i));
  });

  /* ---------- subjects: closed by default, one open at a time ---------- */
  const rupees = (n) => "\u20b9" + n.toLocaleString("en-IN");
  const rows = [];

  const openSubject = (id) => {
    rows.forEach((row) => {
      const open = row.id === id && !row.item.classList.contains("open");
      row.item.classList.toggle("open", open);
      row.button.setAttribute("aria-expanded", String(open));
      row.panel.inert = !open;
    });
  };

  const subjectRow = (s) => {
    const id = "sub-" + s.id;
    const facts = [
      ["Batch size", `${s.batch} students`], ["Classes a week", String(s.perWeek)],
      ["Each class", `${s.minutes} minutes`], ["Teacher", s.teacher]
    ];
    const list = (items) => el("ul", { class: "ticks" }, ...items.map((t) => el("li", {}, t)));
    const enquire = el("a", { class: "btn", href: "#enquiry" }, "Enquire about " + s.name);
    enquire.addEventListener("click", () => {
      $$("#chips input").forEach((c) => { if (c.value === s.name) c.checked = true; });
    });

    const button = el("button", { class: "row-head", type: "button", "aria-expanded": "false", "aria-controls": id + "-panel" },
      el("b", { class: "symbol" }, s.symbol),
      el("span", { class: "row-name" }, s.name + " / ", el("span", { lang: "hi" }, s.hindi)),
      el("span", { class: "row-meta" }, `Batch of ${s.batch}`),
      el("i", { class: "plus", "aria-hidden": "true" }));

    const panel = el("div", { class: "panel", id: id + "-panel" },
      el("div", { class: "panel-clip" },
        el("div", { class: "panel-body" },
          el("p", {}, s.intro),
          el("dl", { class: "facts" }, ...facts.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))),
          el("div", { class: "cols" },
            el("div", {}, el("h4", {}, "Fees"),
              el("table", { class: "fees" }, el("tbody", {}, ...s.fees.map(([cls, amount]) =>
                el("tr", {}, el("th", { scope: "row" }, cls), el("td", {}, `${rupees(amount)} ${SITE.feeInfo.unit}`))))),
              el("p", { class: "small" }, SITE.feeInfo.instalments)),
            el("div", {}, el("h4", {}, "Tests"),
              el("dl", { class: "tests" }, ...SITE.tests.map(([when, what]) => el("div", {}, el("dt", {}, when), el("dd", {}, what))))),
            el("div", {}, el("h4", {}, "Notes and teaching method"),
              list(["Printed chapter notes in Hindi and English", "Previous year board questions", "Doubt session after class", ...s.method]))),
          enquire)));
    panel.inert = true;

    const item = el("article", { class: "row", id }, el("h3", {}, button), panel);
    item.style.setProperty("--c", s.color);
    button.addEventListener("click", () => {
      openSubject(id);
      // closing a row above can push this one off screen
      setTimeout(() => {
        if (item.classList.contains("open") && item.getBoundingClientRect().top < 64) {
          item.scrollIntoView({ behavior: still ? "auto" : "smooth" });
        }
      }, 450);
    });
    rows.push({ id, item, button, panel });
    return item;
  };

  SITE.subjects.forEach((s, i) => {
    $("#subjectList").append(reveal(subjectRow(s), i));
    $("#chips").append(el("label", {},
      el("input", { type: "checkbox", name: "subject", value: s.name }), el("span", {}, s.name)));
  });
  $("#feeNote").textContent = SITE.feeInfo.class10;

  // the subject tiles in the hero open their row
  $$(".atom").forEach((a) => a.addEventListener("click", () => {
    const id = a.hash.slice(1);
    if (!$("#" + id).classList.contains("open")) openSubject(id);
  }));

  /* ---------- batches, teachers, facilities, results, FAQ ---------- */
  SITE.batches.forEach((b, i) => {
    $("#batchList").append(reveal(el("li", {},
      el("h3", {}, b.name), el("p", {}, b.subjects),
      el("p", { class: "time" }, b.time),
      el("p", {}, "Starts " + b.start),
      el("p", { class: "meta" }, el("span", {}, `Batch of ${b.size}`), el("b", {}, `${b.seats} seats left`)),
      meter(((b.size - b.seats) / b.size) * 100)), i, i % 2 ? "right" : "left"));
  });

  SITE.teachers.forEach((t, i) => {
    const lead = i === 0;
    const card = el("article", { class: "teacher" + (lead ? " lead-teacher" : " tilt") },
      el("div", { class: "photo" }, person(t.photo, t.name)),
      el("div", { class: "info" },
        el("h3", {}, t.name), el("p", { class: "role" }, t.role),
        el("p", {}, t.qualification), el("p", {}, t.experience),
        t.about ? el("p", { class: "about-line" }, t.about) : null));
    $("#teacherList").append(reveal(card, lead ? 0 : i - 1, lead ? "zoom" : "flip"));
  });

  SITE.facilities.forEach((f, i) => {
    $("#facilityList").append(reveal(el("li", {},
      el("span", { class: "f-icon" }, icon(f.icon)), el("h3", {}, f.name), el("p", {}, f.text)), i % 3));
  });

  const resultCard = (r) => el("li", { class: "result" },
    el("div", { class: "score", "data-score": r.score }, person(r.photo, r.name)),
    el("p", { class: "pct" }, r.score + "%"),
    el("h3", {}, r.name), el("p", {}, `${r.exam}, ${r.year}`),
    el("p", { class: "best" }, r.best));

  // three sets of cards make the loop; the copies are hidden from screen readers
  for (let copy = 0; copy < 3; copy++) {
    SITE.results.forEach((r) => {
      const card = resultCard(r);
      if (copy) card.setAttribute("aria-hidden", "true");
      $("#resultList").append(card);
    });
  }

  SITE.faqs.forEach((f) => {
    $("#faqList").append(el("details", { name: "faq" }, el("summary", {}, f.q), el("p", {}, f.a)));
  });

  const hasSample = Object.values(SITE).some((v) => Array.isArray(v) && v.some((x) => x.sample)) || SITE.feeInfo.sample;
  $("#demo").hidden = !hasSample;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- loader ---------- */
  const LOAD_MS = still ? 0 : 1900;
  const pct = $("#pct");
  const began = performance.now();
  const countLoad = (now) => {
    const p = clamp((now - began) / (LOAD_MS || 1));
    pct.textContent = Math.round(p * 100) + "%";
    if (p < 1) requestAnimationFrame(countLoad);
  };
  requestAnimationFrame(countLoad);
  setTimeout(() => root.classList.add("loaded"), LOAD_MS);

  /* ---------- mobile menu ---------- */
  const burger = $("#burger");
  const menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); }
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#nav")) setMenu(false); });

  /* ---------- scroll reveal, counters, result rings ---------- */
  const animate = (duration, step) => {
    if (still) { step(1); return; }
    const start = performance.now();
    const tick = (now) => {
      const p = clamp((now - start) / duration);
      step(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const watch = (nodes, run, threshold) => {
    if (!("IntersectionObserver" in window)) { nodes.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold, rootMargin: "0px 0px -5% 0px" });
    nodes.forEach((n) => io.observe(n));
  };
  // threshold 0.01 so that tall blocks still reveal on small screens
  watch($$("[data-reveal]"), (n) => n.classList.add("in"), 0.01);
  watch($$("[data-count]"), (n) => {
    const end = Number(n.dataset.count);
    animate(1500, (p) => { n.textContent = Math.round(end * p).toLocaleString("en-IN"); });
  }, 0.6);
  watch([$("#carousel")], () => {
    $$(".score").forEach((n) => animate(1500, (p) => n.style.setProperty("--p", Number(n.dataset.score) * p)));
  }, 0.2);

  /* ---------- infinite results carousel ---------- */
  const carousel = $("#carousel");
  const slides = $("#resultList");
  const hint = $("#carouselHint");
  const SPEED = 45;            // pixels per second
  let paused = still;          // latched by a click on the carousel
  let holding = false;         // finger or mouse button currently down
  let onScreen = false;
  let position = 0;
  let previous = 0;
  let frame = 0;

  const setWidth = () => slides.children[SITE.results.length].offsetLeft - slides.children[0].offsetLeft;

  const setPaused = (value) => {
    paused = value;
    carousel.classList.toggle("paused", paused);
    hint.textContent = paused
      ? (still ? "Swipe or scroll to see all students." : "Paused. Click anywhere outside the cards to play.")
      : "Click a card to pause.";
  };

  const move = (now) => {
    const seconds = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    if (!paused && !holding) {
      const width = setWidth();
      position += SPEED * seconds;
      if (position >= width) position -= width;
      carousel.scrollLeft = position;
    } else {
      position = carousel.scrollLeft;
    }
    frame = onScreen ? requestAnimationFrame(move) : 0;
  };
  const start = () => {
    if (still || frame || !onScreen) return;
    previous = performance.now();
    frame = requestAnimationFrame(move);
  };

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    start();
  }).observe(carousel);

  // tap or click inside stops it, anywhere else starts it again.
  // Pointer events are used because iPhones send no "click" for plain areas.
  let downAt = null;
  carousel.addEventListener("pointerdown", () => { holding = true; });
  document.addEventListener("pointerdown", (e) => { downAt = [e.clientX, e.clientY]; });
  document.addEventListener("pointerup", (e) => {
    holding = false;
    const tapped = downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 8;
    if (tapped && !still && carousel.contains(e.target) !== paused) setPaused(!paused);
  });
  document.addEventListener("pointercancel", () => { holding = false; });
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!still) setPaused(!paused); }
  });
  // swiping while paused also wraps round
  carousel.addEventListener("scroll", () => {
    if (!paused && !holding) return;
    const width = setWidth();
    if (carousel.scrollLeft < 2) carousel.scrollLeft += width;
    else if (carousel.scrollLeft >= width * 2 - 2) carousel.scrollLeft -= width;
  }, { passive: true });
  setPaused(paused);

  /* ---------- scroll-linked effects ---------- */
  const nav = $("#nav");
  const bar = $("#progress");
  const toTop = $("#toTop");
  const steps = $$("#journey li");
  const timeline = $("#journey ol");
  const links = $$('#menu a[href^="#"]:not(.btn)');
  const cards = $$("#stack li");
  const layers = $$("[data-parallax]");
  const marquees = $$("[data-marquee]");
  const floating = $("#float");
  const form = $("#form");
  const heroCopy = $("#heroCopy");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = root.scrollHeight - vh;
    const done = max > 0 ? y / max : 0;
    nav.classList.toggle("stuck", y > 20);
    bar.style.transform = `scaleX(${done})`;
    toTop.style.setProperty("--s", done * 100);

    const box = timeline.getBoundingClientRect();
    const filled = clamp((vh * 0.75 - box.top) / box.height);
    timeline.style.setProperty("--fill", filled);
    steps.forEach((s, i) => s.classList.toggle("on", filled > i / steps.length));

    let current = "";
    $$("main section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top < vh * 0.4) current = s.id;
    });
    current = { method: "subjects", enquiry: "contact" }[current] || current;
    links.forEach((a) => a.classList.toggle("active", a.hash === "#" + current));

    if (!still) {
      // layers move relative to their parent's distance from the middle of the screen
      layers.forEach((node) => {
        const r = node.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const inHero = node.closest(".hero");
        const offset = inHero ? y : r.top + r.height / 2 - vh / 2;
        const speed = Number(node.dataset.parallax) * (window.innerWidth < 961 ? 0.4 : 1);
        node.style.translate = `0 ${offset * speed}px`;
      });
      marquees.forEach((node) => {
        const dir = Number(node.dataset.marquee);
        const span = node.scrollWidth / 3;
        const shift = (y * 0.35) % span;
        node.style.translate = `${dir < 0 ? -shift : shift - span}px 0`;
      });
      heroCopy.style.opacity = String(window.innerWidth > 960 ? 1 - clamp((y - 150) / 500) : 1);

      // earlier method cards shrink as the next one slides over them
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        const covered = clamp(1 - (gap - 22) / card.offsetHeight);
        card.style.scale = String(1 - covered * 0.06);
        card.style.filter = `brightness(${1 - covered * 0.25})`;
      });
    }

    // on small screens, keep the floating buttons off the hero and the form
    const f = form.getBoundingClientRect();
    const onForm = f.top < vh - 100 && f.bottom > 100;
    const onHero = $("#home").getBoundingClientRect().bottom > vh * 0.6;
    floating.classList.toggle("hide", window.innerWidth < 640 && (onForm || onHero));
    ticking = false;
  }
  function request() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  }
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  onScroll();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }));

  /* ---------- pointer effects ---------- */
  if (!still && finePointer) {
    const art = $("#heroArt");
    $(".hero").addEventListener("pointermove", (e) => {
      const r = art.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      $$(".atom", art).forEach((a) => {
        a.style.setProperty("--x", dx * a.dataset.depth + "px");
        a.style.setProperty("--y", dy * a.dataset.depth + "px");
      });
    });
    $$(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
        card.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 10 + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--rx");
        card.style.removeProperty("--ry");
      });
    });
  }

  /* ---------- WhatsApp enquiry ---------- */
  const error = $("#formError");
  const rules = [
    ["name",   (v) => v.length >= 2,            "Enter the student's name."],
    ["phone",  (v) => /^[6-9]\d{9}$/.test(v),   "Enter a 10 digit mobile number."],
    ["cls",    Boolean,                         "Select a class."],
    ["board",  Boolean,                         "Select a board."],
    ["medium", Boolean,                         "Select a medium."]
  ];

  form.addEventListener("input", (e) => {
    e.target.removeAttribute("aria-invalid");
    error.textContent = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || "").trim();

    for (const [key, ok, message] of rules) {
      if (ok(get(key))) continue;
      const field = form.elements.namedItem(key);
      field.setAttribute("aria-invalid", "true");
      field.focus();
      error.textContent = message;
      return;
    }

    const lines = [
      "Hello Pragati Chemistry Classes, I want to enquire about admission.",
      "",
      "Name: " + get("name"),
      "Mobile: " + get("phone"),
      "Class: " + get("cls"),
      "Board: " + get("board"),
      "Medium: " + get("medium"),
      "Subjects: " + (data.getAll("subject").join(", ") || "Not decided")
    ];
    if (get("msg")) lines.push("Message: " + get("msg"));

    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    $("#formStatus").replaceChildren(
      "Press send in WhatsApp to finish. ",
      el("a", { href: url, target: "_blank", rel: "noopener" }, "Open the message again")
    );
  });
})();
