import { notes, thumb } from "./caseNotes.js";
import { mountViewer } from "./viewer.js";
import "./styles.css";
import "./styles-more.css";
import { mediaManifest as media } from "./media-manifest.js";
import sheets from "./links.js";
import { toggle, pop } from "./audio.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import "./journey.css";
import "./director.css";
import "./finish.css";
import "./panel.css";
import "./review.css";
import { direct, awaken } from "./director.js";
import { mount } from "./journey.js";
gsap.registerPlugin(ScrollTrigger, Draggable);
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const base = import.meta.env.BASE_URL,
  pose = (n) => base + "mini/" + n + ".webp";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer:fine) and (hover:hover)").matches;
const projects = [
  [
    "koko-krunch",
    "Koko Krunch Strawberry",
    "Chocolate had a good run. What about strawberry?",
    "I led a team in planning how to get Vietnamese shoppers to try strawberry cereal. We brought five departments together around a VND 3 billion launch proposal.",
    "Team Leader · Go-to-market proposal",
    "#ff9bcb",
  ],
  [
    "huda-ice-twist",
    "Huda Ice Twist",
    "What makes a night worth remembering?",
    "Price was getting in the way of that first sip. I led the research into what might convince young lager drinkers to give Huda Ice Twist a try.",
    "Team Leader · Campaign proposal",
    "#85ddff",
  ],
  [
    "scentie-ecommerce",
    "SCENTIE",
    "What does your mood smell like?",
    "We built a fragrance store around five moods. I worked on pricing, bundles and packaging, then got my hands into the HTML, CSS and JavaScript.",
    "Academic team project · E-Commerce",
    "#cabaff",
  ],
  [
    "babe-digital-creatory",
    "BABÉ STOP AKN",
    "Can we talk about acne without the chemistry lecture?",
    "I researched how young adults approach acne care and helped Team ECOMMark develop a three-month campaign for BABÉ STOP AKN.",
    "Digital Creatory 2026 · IMC proposal",
    "#a1f5ca",
  ],
];
const events = [
  [
    "cmo-2025",
    "CMO Think And Action 2025",
    "Event Manager Assistant",
    "My first time backstage. I led a six-person logistics team, worked on the gift sets and helped run Gala Night for 990+ guests.",
    "I helped run registration for a competition with 3,000+ registrations and designed gift sets for finalists, sponsors and students.",
  ],
  [
    "kpsnd-2025",
    "Kham Pha Su Nang Dong 2025",
    "Event Manager",
    "Somewhere between the spreadsheets and rehearsals, our team of 29 put together a welcome event for over 1,700 UEH freshmen.",
    "Attendance rose roughly 70% year over year. I managed the programme timeline, worked with external collaborators and shaped the story of the show.",
  ],
  [
    "cmo-2026",
    "CMO Think And Action 2026",
    "Event Manager",
    "A year after my first CMO competition, I was leading 34 people, coordinating speakers and running an event that welcomed over 1,700 attendees.",
    "We reached 4,000+ people online and offline and recorded 80% satisfaction. I coordinated milestones, speaker briefs, training and gifts.",
  ],
];
const agency = [
  [
    "milo-sandwich",
    "MILO Sandwich & OREO Ice Cream",
    9,
    "I managed 7–8 major MILO deliverables and 10–12 supporting tasks, plus 5–6 OREO Ice Cream adaptations.",
  ],
  [
    "swiss-camp",
    "Swiss Camp · Nestlé NAN",
    6,
    "I handled 8–10 key visual adaptations, from the brief through quality checks and delivery.",
  ],
];
const decks = {};
const image = (src, alt) =>
  '<img loading="lazy" src="' + src + '" alt="' + alt + '">';
$("#agency").innerHTML = agency
  .map(([id, name, n, copy]) => {
    decks[id] = {
      name,
      copy,
      slides: Array.from({ length: n }, (_, i) => ({
        src:
          base + "assets/experience/bigcamp/" + id + "/0" + (i + 1) + ".webp",
        label: name,
      })),
    };
    const [brand, product] =
      id === "milo-sandwich"
        ? ["MILO & OREO", "Sandwich & Ice Cream"]
        : ["Nestlé NAN", "Swiss Camp"];
    return `<button class="cover" data-deck="${id}" aria-label="View ${name}, ${n} images"><span class="campaign">${image(decks[id].slides[0].src, "")}</span><span class="brandLine"><span><b>${brand}</b>${product}</span><small><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="4" width="15" height="12" rx="2"/><path d="M3 8v10a2 2 0 0 0 2 2h13"/></svg>${n} selected</small></span></button>`;
  })
  .join("");
$("#tickets").innerHTML = events
  .map(([id, name, role, text, copy], i) => {
    decks[id] = { name, slides: media.journey[id], copy };
    decks[id + "-out"] = {
      name: name + " · Event work",
      slides: media.outcomes[id],
      sheet: sheets[i],
      copy: text,
    };
    const photos = media.journey[id];
    return `<div class="ticket">
    <button class="eventPhotos" data-deck="${id}" aria-label="View ${photos.length} photos from ${name}">
    <span class="eventPortrait">${image(photos[0].src, "")}</span>
    <span class="eventStrip">${photos
      .slice(1, 4)
      .map((photo) => image(thumb(photo.src), ""))
      .join("")}<span>View ${photos.length} photos</span></span></button>
    <article><b>${role}</b><h3>${name}</h3><p>${text}</p>
    <div class="actions"><button data-deck="${id}-out" class="pill">Event work</button>
    <a class="planning" href="${sheets[i]}" target="_blank" rel="noopener">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h11l5 5v13H4zM15 3v6h5M8 12h8m-8 4h8m-5-4v4"/></svg>Planning sheet</a></div></article></div>`;
  })
  .join("");
const moods = ["Focus", "Energy", "Calm", "Date", "Fun"];
$("#cases").innerHTML = projects
  .map(([id, name, title, text, role, color], i) => {
    const slides = media.projects[id];
    decks[id] = { name, slides };
    return `<section class="case" id="${id}" style="background:${color}"><article><b>${name}</b><h2>${title}</h2><p>${text}</p><small>${role}</small><br><div class="actions"><button class="pill thinking" data-case="${i}"><svg viewBox="0 0 28 26" aria-hidden="true"><path d="M8 17C1 17 1 7 7 7C8 0 17 0 19 5C27 3 29 16 22 17Q19 21 15 18Q11 21 8 17Z"/><circle cx="7" cy="22" r="1.6"/><path d="M10 10h.1m4 0h.1m4 0h.1"/></svg>My thinking</button><button class="deckLink" data-deck="${id}">View ${slides.length} slides</button></div><div class="caseTools"><button data-index>All projects</button><button data-share="${id}">${location.protocol === "file:" ? "Copy local link" : "Copy case link"}</button></div>${i === 2 ? '<br><div class="moods">' + moods.map((m, j) => '<button data-mood="' + j + '" aria-pressed="false">' + m + "</button>").join(" ") + "</div>" : ""}</article><div class="visual"><button class="poster" data-deck="${id}" aria-label="Open ${name} deck">${image(slides[0].src, name)}</button>${i > 1 ? image(pose(i === 2 ? "write" : "spa"), "Mini Quý") : ""}</div></section>`;
  })
  .join("");
$(".flick").innerHTML = projects
  .slice(0, 3)
  .map(([id]) => image(thumb(decks[id].slides[0].src), ""))
  .join("");
mount(gsap, ScrollTrigger, reduced, base, pop);
const panel = $("#panel"),
  content = $("#content");
let gallery, previous;
const lastPage = new Map();
history.scrollRestoration = "manual";
function mark(key, replace = false) {
  if (location.hash === "#" + key) return;
  history[replace ? "replaceState" : "pushState"]({}, "", "#" + key);
}
function visit(key, record = true) {
  const node = document.getElementById(key);
  if (!node) return;
  if (record) mark(key);
  if (seek(key)) return;
  if (key === "home") window.scrollTo({ top: 0, behavior: "instant" });
  else node.scrollIntoView({ behavior: "instant" });
  node.tabIndex = -1;
  node.focus({ preventScroll: true });
}
function rememberCase() {
  if (panel.open) return;
  const current = all(".case:not([inert])").find((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= innerHeight * 0.4 && r.bottom > innerHeight * 0.4;
  });
  if (current) mark(current.id, true);
  else if (location.hash.slice(1) in notes) {
    const node = all(
      "#home,#about,#mind,#education,#toolkit,#experience,#events,#works,#last,#contact",
    )
      .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.45)
      .pop();
    if (node) mark(node.id, true);
  }
}
let settled;
window.addEventListener(
  "scroll",
  () => {
    clearTimeout(settled);
    settled = setTimeout(rememberCase, 360);
  },
  { passive: true },
);
let replay = false;
function rememberPanel(state, push = false) {
  if (replay) return;
  history[push ? "pushState" : "replaceState"]({ overlay: true, ...state }, "");
}
function open(html, kind = "sheet") {
  const wasOpen = panel.open;
  if (!wasOpen) {
    previous = document.activeElement;
    rememberCase();
    rememberPanel({ view: kind }, true);
  }
  panel.classList.remove("reading");
  gallery = null;
  delete panel.dataset.closing;
  panel.dataset.kind = kind;
  $("#menu").setAttribute("aria-expanded", String(kind === "menu"));
  panel.setAttribute(
    "aria-label",
    kind === "menu"
      ? "Portfolio menu"
      : kind === "gallery"
        ? "Image viewer"
        : "Portfolio",
  );
  content.innerHTML = html;
  if (!wasOpen) panel.showModal();
  else if (!reduced)
    content.animate(
      [
        { opacity: 0.25, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 200, easing: "ease-out" },
    );
  panel.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
// Keep the dialog in the top layer until both panel and backdrop finish.
async function closePanel() {
  if (!panel.open || panel.dataset.closing) return;
  panel.dataset.closing = "true";
  if (!reduced)
    await Promise.allSettled(panel.getAnimations().map((a) => a.finished));
  if (!panel.dataset.closing) return;
  panel.close();
  panel.classList.remove("reading");
  delete panel.dataset.closing;
  $("#menu").setAttribute("aria-expanded", "false");
  gallery = null;
  previous?.focus({ preventScroll: true });
  previous = null;
  content.replaceChildren();
}
let closing;
function dismiss() {
  if (closing) return closing;
  if (!history.state?.overlay) return closePanel();
  closing = new Promise((resolve) => {
    window.addEventListener(
      "popstate",
      async () => {
        await closePanel();
        // Let the browser finish restoring the previous fragment before navigating.
        await new Promise(requestAnimationFrame);
        closing = null;
        resolve();
      },
      { once: true },
    );
    history.go(history.state.fromNotes ? -2 : -1);
  });
  return closing;
}
window.addEventListener("popstate", async (event) => {
  if (closing) return;
  const state = event.state;
  if (state?.overlay) {
    replay = true;
    if (state.view === "notes") showNotes(state.id, state);
    else if (state.view === "deck")
      browse(state.id, state.page, state.fromNotes);
    else if (state.view === "index") $(".fast").click();
    else if (state.view === "menu") $("#menu").click();
    else if (state.view === "quiz") $(".quiz").click();
    else if (state.view === "play") {
      $("#menu").click();
      $(".shortcut:last-child").click();
    } else if (state.view === "deadline") deadline();
    replay = false;
    return;
  }
  if (panel.open) {
    await closePanel();
    return;
  }
  visit(location.hash.slice(1) || "home", false);
});
$("#close").onclick = dismiss;
panel.oncancel = (e) => {
  e.preventDefault();
  if (panel.classList.contains("reading")) gallery.toggle();
  else if (history.state?.fromNotes) history.back();
  else dismiss();
};
panel.onclick = (e) => {
  if (e.target !== panel) return;
  const b = panel.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    dismiss();
};
window.addEventListener("resize", () => gallery?.resize());
$("#menu").onclick = () =>
  open(
    `<div class="menuHead"><img alt="" src="${base}mini/mascot-192.png">Menu</div><nav aria-label="Portfolio">` +
      [
        "Meet Quý",
        "About",
        "Education",
        "Toolkit",
        "Agency",
        "Events",
        "Project index",
        "Contact",
      ]
        .map(
          (n, i) =>
            '<a href="#' +
            [
              "home",
              "about",
              "education",
              "toolkit",
              "experience",
              "events",
              "projects",
              "contact",
            ][i] +
            '"><span aria-hidden="true">0' +
            (i + 1) +
            "</span>" +
            n +
            "</a>",
        )
        .join("") +
      "</nav>",
    "menu",
  );
function showNotes(id, restore) {
  const { name, slides } = decks[id],
    note = notes[id];
  const links = note.evidence
    .map(
      ([page, title]) =>
        `<button data-deck="${id}" data-slide="${page - 1}"><img alt="" src="${thumb(slides[page - 1].src)}"><span>${title} <small>${String(page).padStart(2, "0")}</small></span></button>`,
    )
    .join("");
  open(`<div class="thinkingPage"><span>My thinking</span><h3>${name}</h3>
  <dl><dt>What I noticed</dt><dd>${note.observation}</dd><dt>Our decision</dt><dd>${note.decision}</dd><dt>My part</dt><dd>${note.part}</dd><dt>Next question</dt><dd>${note.nextTest}</dd></dl>
  <div class="sources" aria-label="Evidence from the deck">${links}</div>
  <button class="pill" data-deck="${id}">${lastPage.get(id) ? "Resume deck" : "View deck"} →</button></div>`);
  panel.setAttribute("aria-label", name + " · My thinking");
  rememberPanel({ view: "notes", id });
  if (restore) {
    panel.scrollTop = restore.offset;
    all(".thinkingPage button")[restore.source]?.focus({ preventScroll: true });
  }
}
function browse(
  id,
  first = lastPage.get(id) ?? 0,
  fromNotes = !!$(".thinkingPage"),
) {
  if (fromNotes) {
    rememberPanel({
      view: "notes",
      id,
      offset: panel.scrollTop,
      source: all(".thinkingPage button").indexOf(document.activeElement),
    });
    rememberPanel({ view: "deck", id, fromNotes }, true);
  }
  const i = projects.findIndex((project) => project[0] === id);
  const prop =
    ["berry", "citrus", "scent", "care"][i] ??
    (id in media.journey || id.endsWith("-out") ? "shout" : "plan");
  open("", "gallery");
  panel.setAttribute("aria-label", decks[id].name);
  gallery = mountViewer(content, {
    deck: decks[id],
    note: notes[id],
    fromNotes,
    onPage(page) {
      lastPage.set(id, page);
      rememberPanel({ view: "deck", id, fromNotes, page });
    },
    first,
    photos: id in media.journey,
    icon: base + "props/" + prop + ".webp",
    accent: projects[i]?.[5] ?? "#c1fa37",
    reduced,
    pop,
  });
}
document.addEventListener("click", (e) => {
  if (panel.dataset.closing) return;
  const el = e.target.closest("button,a");
  if (!el) return;
  pop(450);
  if (el.hasAttribute("data-pick")) previous = null;
  if (el.matches('[href^="#"]') && !e.defaultPrevented) {
    e.preventDefault();
    const key = el.hash.slice(1);
    if (key === "projects") return $(".fast").click();
    previous = null;
    if (panel.open) dismiss().then(() => visit(key));
    else visit(key);
    return;
  }
  if (el.hasAttribute("data-index")) $(".fast").click();
  if (el.dataset.share)
    copyValue(el, new URL("#" + el.dataset.share, location.href).href);
  if (el.dataset.deck)
    browse(
      el.dataset.deck,
      el.hasAttribute("data-slide") ? Number(el.dataset.slide) : undefined,
    );
  if (el.dataset.case) showNotes(projects[el.dataset.case][0]);
});
let typed = "";
document.addEventListener("keydown", (e) => {
  if (
    gallery &&
    !e.altKey &&
    !e.metaKey &&
    !e.ctrlKey &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  ) {
    e.preventDefault();
    gallery.step(e.key === "ArrowLeft" ? -1 : 1);
  }
  if (panel.open || e.metaKey || e.ctrlKey) return;
  typed = (typed + e.key.toLowerCase()).slice(-8);
  if (typed.endsWith("quy")) {
    burst(innerWidth / 2, innerHeight / 2);
    say("Quý was here.");
  }
  if (typed === "deadline") deadline();
});
$("#audio").onclick = () => {
  const on = toggle();
  $("#audio").setAttribute("aria-pressed", on);
  $("#audio span").textContent = on ? "Sound on" : "Sound off";
};
let timer;
function say(s) {
  const t = $("#toast");
  t.textContent = s;
  t.style.display = "block";
  clearTimeout(timer);
  timer = setTimeout(() => (t.style.display = "none"), 2400);
}
async function copyValue(button, value) {
  const original = button.textContent;
  if (button.disabled) return;
  button.disabled = true;
  try {
    await navigator.clipboard.writeText(value);
    button.textContent = "Copied";
    say(
      button.id === "copy"
        ? "Email copied"
        : location.protocol === "file:"
          ? "Local link copied. It works on this device."
          : "Case link copied",
    );
    setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
    }, 1500);
  } catch {
    button.disabled = false;
    const input = document.createElement("input");
    input.value = value;
    input.readOnly = true;
    input.className = "copyFallback";
    input.setAttribute("aria-label", "Copy this text manually");
    button.after(input);
    input.focus();
    input.select();
    input.onblur = () => input.remove();
    say("Couldn’t copy. Select and copy the highlighted text.");
  }
}
$("#copy").onclick = (e) => copyValue(e.currentTarget, "tanquy.work@gmail.com");
function burst(x, y) {
  pop(830);
  if (reduced) return;
  for (let i = 0; i < 25; i++) {
    const b = document.createElement("i");
    document.body.append(b);
    b.style.cssText =
      "position:fixed;pointer-events:none;z-index:32;left:" +
      x +
      "px;top:" +
      y +
      "px;width:9px;height:16px;background:" +
      ["#ff71be", "#424bff", "#ffdf12", "#ff5932"][i % 4];
    gsap.to(b, {
      x: gsap.utils.random(-190, 190),
      y: gsap.utils.random(-240, 110),
      rotation: 500,
      duration: 0.86,
      opacity: 0,
      onComplete: () => b.remove(),
    });
  }
}
all(".award").forEach(
  (b) =>
    (b.onclick = (e) => {
      burst(e.clientX, e.clientY);
      if (!reduced)
        gsap.fromTo(
          b.querySelector("img"),
          { rotationY: 0 },
          { rotationY: 360 },
        );
    }),
);
function deadline() {
  open(
    '<h3>Everything is fine.</h3><img class="preview" src="' +
      pose("fire") +
      '" alt="Quý on deadline"><p id="clock">00:10</p><button class="pill" id="extend">Give me an extension.</button>',
  );
  rememberPanel({ view: "deadline" });
  let n = 10;
  const clock = $("#clock");
  const interval = setInterval(() => {
    if (!clock.isConnected || !panel.open) return clearInterval(interval);
    clock.textContent = "00:0" + --n;
    pop(205);
    if (!n) {
      clearInterval(interval);
      clock.textContent = "Sent. Just in time.";
    }
  }, 1000);
  $("#extend").onclick = () => {
    dismiss();
    say("Extended. Go get a coffee.");
  };
}
$(".deadline").onclick = deadline;
$("#coffee").onclick = () => {
  say("I can hear colours.");
  if (!reduced)
    gsap.fromTo(
      "#coffee",
      { rotation: -6 },
      {
        rotation: 6,
        duration: 0.08,
        yoyo: true,
        repeat: 10,
        onComplete: () => gsap.set("#coffee", { rotation: 0 }),
      },
    );
};
$("#sleep").onclick = () => {
  const img = $("#sleep img");
  img.src = pose("run");
  say("I was thinking!");
  setTimeout(() => (img.src = pose("sleep")), 2200);
};
all("[data-mood]").forEach(
  (b, i) =>
    (b.onclick = () => {
      all("[data-mood]").forEach((btn) =>
        btn.setAttribute("aria-pressed", b === btn),
      );
      const scene = b.closest("section"),
        img = scene.querySelector(".visual>img:not(.object)");
      scene.style.background = [
        "#8dd6ff",
        "#ff9550",
        "#7ceaca",
        "#ffa3cc",
        "#ffe24a",
      ][i];
      img.src = pose(["write", "run", "calm", "smirk", "jump"][i]);
      if (i === 4) burst(innerWidth * 0.65, innerHeight * 0.5);
      if (!reduced)
        gsap.fromTo(
          img,
          { scale: 0.6, rotate: -14 },
          { scale: 1, rotate: 0, ease: "back.out" },
        );
    }),
);
const mini = $("#mini img"),
  quip = $("#quip"),
  initial = quip.innerHTML;
let pokes = 0,
  back;
function react(name, line) {
  clearTimeout(back);
  mini.src = pose(name);
  quip.textContent = line;
  if (!reduced)
    gsap.fromTo(
      mini,
      { rotate: -12, scale: 0.8 },
      { rotate: 0, scale: 1, ease: "elastic.out(1,.5)", duration: 0.65 },
    );
  back = setTimeout(() => {
    mini.src = pose("jump");
    quip.innerHTML = initial;
    pokes = 0;
  }, 2600);
}
$("#mini").onclick = () => {
  let i = pokes++ % 6;
  if (i > 3) {
    react(
      i === 4 ? "hmm" : "run",
      i === 4 ? "I have feelings." : "I'm telling HR.",
    );
    if (i === 5 && !reduced)
      gsap.fromTo(
        mini,
        { xPercent: 0 },
        {
          xPercent: 130,
          repeat: 1,
          yoyo: true,
          repeatDelay: 0.36,
          duration: 0.44,
          ease: "power2.in",
        },
      );
    return;
  }
  react(
    ["laugh", "hmm", "angry", "cry"][i],
    ["Oh, hi!", "...yes?", "You good?", "Trời ơi."][i],
  );
  pop(820 - i * 97);
};
const intro = $("#intro");
function start() {
  if (intro.hidden) return;
  intro.hidden = true;
  intro.style.display = "none";
  if (!reduced && !location.hash && !scrollY && !intro.querySelector(".wake")) {
    gsap.from("h1 i", {
      y: -80,
      rotation: -12,
      stagger: 0.04,
      duration: 0.6,
      ease: "back.out",
    });
    gsap.from(".stage", {
      y: 160,
      rotation: 12,
      opacity: 0,
      ease: "back.out",
      duration: 0.7,
    });
  }
}
all("h1 span").forEach(
  (s) =>
    (s.innerHTML = [...s.textContent].map((c) => "<i>" + c + "</i>").join("")),
);
if (!location.hash && !reduced) {
  const wake = awaken(intro, gsap, pose, start);
  intro.onclick = () => {
    wake.progress(1);
    start();
  };
  window.addEventListener(
    "scroll",
    () => {
      wake.progress(1);
      start();
    },
    { once: true },
  );
} else start();
$("#mind input").oninput = (e) => {
  const v = +e.target.value;
  $("#mind").style.setProperty("--x", v + "%");
  $("#mind strong").textContent =
    v > 65
      ? "Would anyone stop scrolling?"
      : v < 35
        ? "What would change their mind?"
        : "I like asking what if. I like figuring out how even more.";
};
if (!reduced) {
  if (fine) {
    const cursor = $("#cursor");
    window.addEventListener("pointermove", (e) => {
      const hit = e.target.closest("a,button,h1");
      cursor.classList.toggle(
        "active",
        !!hit && !panel.open && !hit.closest("#intro"),
      );
      cursor.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      cursor.textContent = hit?.dataset.deck
        ? "VIEW"
        : hit?.id === "mini"
          ? "POKE"
          : "";
      if (scrollY < innerHeight)
        gsap.to(".orbit", {
          x: (e.clientX / innerWidth - 0.5) * 50,
          y: (e.clientY / innerHeight - 0.5) * 45,
          overwrite: true,
        });
    });
    document.addEventListener("pointerleave", () =>
      cursor.classList.remove("active"),
    );
    all("h1 i").forEach((el, i) => {
      el.onpointerenter = () => {
        pop(295 + 50 * i);
        gsap.to(el, {
          y: -22,
          rotation: i % 2 ? 10 : -12,
          duration: 0.17,
          overwrite: true,
        });
      };
      el.onpointerleave = () =>
        gsap.to(el, {
          y: 0,
          rotation: 0,
          ease: "elastic.out",
          duration: 0.85,
          overwrite: true,
        });
    });
  }
  Draggable.create(".tag,#mini", {
    bounds: "#home",
    allowNativeTouchScrolling: true,
    onDragEnd() {
      gsap.to(this.target, {
        x: 0,
        y: 0,
        ease: "elastic.out(1,.45)",
        duration: 1,
      });
      pop(370);
    },
  });
  all(
    "#about h2,#education h2,.award,.cover,#experience h2,#works h2,#events h2",
  ).forEach((el) =>
    gsap.from(el, {
      y: 64,
      rotate: -3,
      opacity: 0,
      duration: 0.66,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 97%",
        toggleActions: "play none none reset",
      },
    }),
  );
  all(".art img,.side img,.deadline,#coffee,#sleep").forEach((el, i) =>
    gsap.fromTo(
      el,
      { yPercent: 12, rotation: i % 2 ? -8 : 8 },
      {
        yPercent: -5,
        rotation: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section"),
          start: "top bottom",
          end: "bottom 40%",
          scrub: 0.45,
        },
      },
    ),
  );
}
function progress() {
  $("#cursor").classList.remove("active");
  $("#progress").style.transform =
    "scaleX(" +
    scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) +
    ")";
}
window.addEventListener("scroll", progress);
window.addEventListener("load", () => {
  ScrollTrigger.refresh();
  if (history.state?.overlay) history.replaceState({}, "");
  if (location.hash) {
    const key = location.hash.slice(1);
    if (key === "projects") return $(".fast").click();
    visit(key, false);
    // On a cold deep link, font metrics and lazy images can move the case.
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (location.hash === "#" + key && !panel.open) {
          ScrollTrigger.refresh();
          visit(key, false);
        }
      }),
    );
  }
  progress();
});
if (!reduced) {
  const about = $("#about");
  gsap.fromTo(
    ".art .note",
    { scale: 0, rotate: 16 },
    {
      scale: 1,
      rotate: -5,
      ease: "back.out",
      scrollTrigger: {
        trigger: about,
        start: "top 52%",
        toggleActions: "play none none reverse",
      },
    },
  );
  const art = $(".art"),
    lens = document.createElement("div");
  lens.className = "lens";
  art.append(lens);
  art.onpointermove = (e) => {
    if (!fine) return;
    const r = art.querySelector("img").getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top,
      zoom = 1.75;
    Object.assign(lens.style, {
      display: "block",
      top: y + "px",
      left: x + "px",
      backgroundImage: "url(" + base + "quy.webp)",
      backgroundSize: r.width * zoom + "px " + r.height * zoom + "px",
      backgroundPosition: 72 - x * zoom + "px " + (72 - y * zoom) + "px",
      backgroundRepeat: "no-repeat",
    });
  };
  art.onpointerleave = () => (lens.style.display = "none");
  let idle, rest;
  function resetIdle() {
    clearTimeout(idle);
    clearTimeout(rest);
    if (scrollY > innerHeight / 2 || document.hidden) return;
    idle = setTimeout(() => {
      if (!panel.open) {
        mini.src = pose("coffee");
        quip.textContent = "Coffee break?";
      }
    }, 15000);
    rest = setTimeout(() => {
      if (!panel.open) {
        mini.src = pose("sleep");
        quip.textContent = "Zzz...";
      }
    }, 30000);
  }
  function activity() {
    if (/(sleep|coffee).webp$/.test(mini.src)) react("jump", "Back to work!");
    resetIdle();
  }
  for (const type of ["pointermove", "keydown", "scroll", "touchstart"])
    window.addEventListener(type, activity, { passive: true });
  resetIdle();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && scrollY < innerHeight / 2)
      react("run", "Wait for me!");
  });
}
$("#works h2").innerHTML =
  'I have a few questions<span class="question">?</span>';
if (!reduced) {
  const y = $("h1 span:last-child i:last-child");
  y.innerHTML = 'Y<b class="accent"></b>';
  Draggable.create(".accent", {
    onPress() {
      react("hmm", "Where’s my accent?");
    },
    onDragEnd() {
      gsap.to(this.target, { x: 0, y: 0, ease: "bounce.out", duration: 0.68 });
      react("laugh", "Found it.");
    },
  });
}
const seek = direct({
  gsap,
  ScrollTrigger,
  base,
  reduced,
  fine,
  projects,
  mark,
  rememberPanel,
  decks,
  open,
  dismiss,
  pop,
});
// Decode new reactions before the user pokes Mini Quý.
for (const name of ["laugh", "hmm", "angry", "cry"]) {
  const img = new Image();
  img.fetchPriority = "low";
  img.src = pose(name);
  img.decode().catch(() => {});
}
