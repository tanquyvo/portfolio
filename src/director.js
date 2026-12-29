import { notes, thumb } from "./caseNotes.js";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const make = (tag, cls, html = "") => {
  const el = document.createElement(tag);
  el.className = cls;
  el.innerHTML = html;
  return el;
};
const print = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function awaken(intro, g, pose, start) {
  intro.innerHTML =
    '<div class="wake">' +
    ["sleep", "coffee", "jump"]
      .map(
        (n, i) =>
          '<div><img alt="" src="' +
          pose(n) +
          '">' +
          ["Locating brain cells…", "Applying caffeine…", "Okay. Let’s go!"][
            i
          ] +
          "</div>",
      )
      .join("") +
    '</div><span class="iris"></span><small>Skip intro</small>';
  intro.style.display = "grid";
  const frames = intro.querySelectorAll(".wake div");
  const tl = g.timeline({ onComplete: start });
  tl.from(frames[0], {
    rotation: -10,
    scale: 0.72,
    ease: "back.out",
    duration: 0.3,
  });
  frames.forEach((f, i) => {
    if (i)
      tl.from(
        f,
        { autoAlpha: 0, y: 36, rotation: 8, duration: 0.18 },
        i * 0.61,
      );
    if (i < 2)
      tl.to(
        f,
        { autoAlpha: 0, scale: 0.7, rotation: -8, duration: 0.13 },
        i * 0.61 + 0.51,
      );
  });
  tl.to(
    frames[2].firstChild,
    {
      scale: 7,
      transformOrigin: "68% 82%",
      rotation: -13,
      duration: 0.46,
      ease: "power3.in",
    },
    1.62,
  )
    .fromTo(
      ".iris",
      { scale: 0 },
      { scale: 1, duration: 0.42, ease: "power2.inOut" },
      1.82,
    )
    .to(
      intro,
      {
        clipPath: "ellipse(55% 0% at 50% -2%)",
        duration: 0.54,
        ease: "power3.inOut",
      },
      2.24,
    )
    .from(
      ".stage",
      { scale: 0.32, rotate: 18, duration: 0.58, ease: "back.out(1.35)" },
      2.39,
    )
    .from(".lead", { y: 95, opacity: 0, duration: 0.42 }, 2.44);
  return tl;
}
export function direct({
  gsap: g,
  ScrollTrigger: ST,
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
}) {
  const head = $("header");
  const logo = $(".logo");
  const refreshLogo = () => {
    const surface = document.elementFromPoint(18, head.offsetHeight / 2);
    logo.classList.toggle(
      "light",
      !!surface?.closest(".desk,#about,#contact,.gate,.dark"),
    );
    logo.classList.toggle("compact", scrollY > innerHeight * 0.5);
  };
  let pending = false;
  addEventListener(
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => {
          refreshLogo();
          pending = false;
        });
      }
    },
    { passive: true },
  );
  refreshLogo();
  const props = ["berry", "citrus", "scent", "care"],
    names = ["Koko Krunch", "Huda", "SCENTIE", "BABÉ"];
  const pic = (name, dir = "props") =>
    '<img alt="" src="' + base + dir + "/" + name + '.webp">';
  const scroll = (
    trigger,
    start = "top bottom",
    end = "bottom top",
    scrub = 0.22,
  ) => g.timeline({ scrollTrigger: { trigger, start, end, scrub } });
  // The Q opens onto a tunnel of clues to the four projects.
  if (!reduced) {
    const home = $("#home");
    new ResizeObserver(() =>
      home.style.setProperty("--hh", home.offsetHeight + "px"),
    ).observe(home);
    $(".lead a").onclick = (e) => {
      e.preventDefault();
      const about = $("#about"),
        target = scrollY + about.getBoundingClientRect().top;
      const pos = { y: scrollY };
      const flight = g.to(pos, {
        y: target,
        ease: "power1.inOut",
        duration: 1.7,
        onUpdate: () => window.scrollTo(0, pos.y),
        onComplete: () => {
          mark("about");
          about.tabIndex = -1;
          about.focus({ preventScroll: true });
        },
      });
      const stop = () => flight.kill();
      for (const event of ["wheel", "touchstart", "pointerdown", "keydown"])
        window.addEventListener(event, stop, { once: true, passive: true });
    };
    const gate = make(
      "div",
      "gate",
      '<div class="vortex">' +
        print(6, () => "<b></b>") +
        '</div><div class="inside">INSIDE<br>ANDY&#39;S HEAD<span>Mind the mess!</span></div>' +
        [...props, "gold", "shout", "plan", "ask"].map((n) => pic(n)).join(""),
    );
    gate.setAttribute("aria-hidden", "true");
    $("#home").append(gate);
    const t = scroll(".tunnel", "top top", "bottom bottom", 0.16);
    t.to(
      ".stage",
      { rotation: 14, scale: 0.55, xPercent: 45, opacity: 0, duration: 0.29 },
      0,
    )
      .to(
        ".lead",
        {
          scale: 1.7,
          xPercent: 8,
          yPercent: -12,
          rotation: -7,
          opacity: 0,
          duration: 0.29,
        },
        0,
      )
      .fromTo(
        gate,
        { clipPath: "circle(0vmax at 21% 52%)" },
        {
          clipPath: "circle(112vmax at 50% 50%)",
          ease: "power2.inOut",
          duration: 0.42,
        },
        0,
      )
      .fromTo(
        ".vortex",
        { rotation: -75, scale: 0.38 },
        { scale: 2.3, rotation: 50, duration: 1, ease: "none" },
        0,
      )
      .fromTo(
        ".inside",
        { scale: 0.05, rotation: -26, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          rotation: -6,
          ease: "back.out",
          duration: 0.32,
        },
        0.22,
      )
      .to(
        ".inside",
        {
          scale: 3,
          rotation: 7,
          opacity: 0,
          duration: 0.25,
          ease: "power2.in",
        },
        0.72,
      );
    all(".gate>img").forEach((el, i) => {
      const a = (i * Math.PI) / 4 + 0.39,
        x = Math.cos(a),
        y = Math.sin(a);
      t.fromTo(
        el,
        { scale: 0.02, rotation: -100, x: 0, y: 0 },
        {
          scale: 1,
          rotation: i * 42,
          x: () => x * innerWidth * 0.405,
          y: () => y * innerHeight * 0.38,
          duration: 0.32,
        },
        0.19 + i * 0.028,
      ).to(
        el,
        {
          x: () => x * innerWidth * 0.94,
          y: () => y * innerHeight * 0.98,
          rotation: "+=85",
          scale: 2.8,
          duration: 0.31,
          ease: "power2.in",
        },
        0.56 + i * 0.017,
      );
    });
    t.to(".vortex", { opacity: 0, duration: 0.2 }, 0.8);
    t.scrollTrigger.vars.invalidateOnRefresh = true;
    if (fine)
      $("#home").addEventListener("pointermove", (e) => {
        const x = e.clientX / innerWidth - 0.5,
          y = e.clientY / innerHeight - 0.5;
        g.to("#mini", {
          rotationY: x * 13,
          rotationX: -y * 14,
          transformPerspective: 1100,
          duration: 0.44,
          overwrite: "auto",
        });
        g.to(".spark", {
          x: (i) => x * (i ? 68 : -56),
          y: (i) => y * (i ? 60 : -42),
          duration: 0.46,
          overwrite: "auto",
        });
      });
  }
  // A hanging pass, with a damped pendulum and two readable faces.
  const id = $(".idcard"),
    swing = make("div", "swing"),
    flip = make("div", "flip");
  id.before(swing);
  swing.append(flip);
  flip.append(id);
  const back = make(
    "div",
    "return",
    "<b>FOUND ME?</b>If found, please return to the nearest coffee shop.<i></i>",
  );
  flip.append(back);
  swing.tabIndex = 0;
  swing.setAttribute("role", "button");
  swing.setAttribute("aria-label", "Flip student card");
  swing.setAttribute("aria-pressed", "false");
  swing.after(
    make(
      "div",
      "dragHint",
      reduced ? "Tap to flip ↻" : "Pull me! &nbsp; Tap to flip ↻",
    ),
  );
  const turn = () => {
    const flipped = flip.classList.toggle("flipped");
    swing.setAttribute("aria-pressed", flipped);
    back.setAttribute("aria-hidden", !flipped);
    id.setAttribute("aria-hidden", flipped);
    pop(565);
  };
  back.setAttribute("aria-hidden", true);
  swing.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      turn();
    }
  };
  let dragging = false;
  swing.onclick = (e) => {
    if (!dragging || !e.detail) turn();
  };
  if (!reduced) {
    let origin,
      angle = 0,
      v = 0,
      pull = 0,
      frame,
      prev = 0;
    function paint() {
      swing.style.transform =
        "rotate(" + angle + "deg) translateY(" + pull + "px)";
    }
    function tick(now) {
      const dt = Math.min(1.8, (now - prev) / 16.67);
      prev = now;
      v -= 0.029 * angle * dt;
      v *= 0.91 ** dt;
      angle += v * dt;
      pull *= 0.8 ** dt;
      if (Math.abs(v) + Math.abs(angle) + Math.abs(pull) < 0.025) {
        angle = v = pull = 0;
        paint();
        return;
      }
      paint();
      frame = requestAnimationFrame(tick);
    }
    swing.onpointerdown = (e) => {
      if (!e.isPrimary) return;
      cancelAnimationFrame(frame);
      dragging = false;
      origin = [e.clientX, e.clientY];
      swing.setPointerCapture(e.pointerId);
    };
    swing.onpointermove = (e) => {
      if (!origin) return;
      const dx = e.clientX - origin[0],
        dy = e.clientY - origin[1];
      if (Math.hypot(dx, dy) > 5) dragging = true;
      if (!dragging) return;
      const next = g.utils.clamp(-19, 19, -dx * 0.13);
      v = g.utils.clamp(-2, 2, next - angle);
      angle = next;
      pull = g.utils.clamp(-12, 28, dy * 0.22);
      paint();
    };
    swing.onlostpointercapture = () => {
      origin = null;
      prev = performance.now();
      frame = requestAnimationFrame(tick);
    };
    scroll("#education", "top 93%", "top 18%").from(".swing", {
      yPercent: -105,
      rotation: -16,
      scale: 0.8,
      ease: "bounce.out",
    });
  }
  const place = (sel, el) => {
    $(sel).before(el);
    return el;
  };
  const zip = place(
    "#toolkit",
    make(
      "div",
      "zip",
      '<div class="rail"><div class="slider"><span>UNPACK MY BRAIN<img alt="" src="' +
        base +
        'props/zipper.png"></span></div></div>',
    ),
  );
  const boom = place(
    "#experience",
    make(
      "div",
      "boom",
      "<div>" +
        print(5, () => "<i></i>") +
        "<strong>Back to work!</strong></div>",
    ),
  );
  const tear = place(
    "#events",
    make(
      "div",
      "tear",
      "<span>BACKSTAGE &nbsp; ✳ &nbsp; ALL ACCESS &nbsp; ✳ &nbsp; BACKSTAGE &nbsp; ✳ &nbsp; ALL ACCESS</span>" +
        ["cmo-2025", "kpsnd-2025", "cmo-2026"]
          .map(
            (id, i) =>
              '<figure><img loading="lazy" alt="" src="' +
              thumb(decks[id].slides[1].src) +
              '"><figcaption>' +
              ["CMO ’25", "UEH ’25", "CMO ’26"][i] +
              "</figcaption></figure>",
          )
          .join(""),
    ),
  );
  tear.setAttribute("aria-hidden", "true");
  const letter = place(
    "#contact",
    make(
      "div",
      "post",
      '<div class="paperfold"><strong>SAY HI!</strong></div>',
    ),
  );
  if (!reduced) {
    scroll("#mind", "bottom 85%", "bottom 8%")
      .to(
        ".dream img",
        {
          rotationY: 78,
          xPercent: 48,
          scale: 0.35,
          transformPerspective: 650,
          ease: "power2.in",
        },
        0,
      )
      .to(
        ".real img",
        {
          rotationY: -78,
          xPercent: -48,
          scale: 0.35,
          transformPerspective: 650,
          ease: "power2.in",
        },
        0,
      );
    scroll(zip).fromTo(
      ".slider",
      { xPercent: -48 },
      { xPercent: 48, ease: "none" },
    );
    scroll(boom)
      .fromTo(
        ".boom i",
        { scale: 0.01 },
        { scale: 1.3, stagger: 0.075, ease: "power2.out" },
        0,
      )
      .from(
        ".boom strong",
        { scale: 0.12, rotation: -24, ease: "back.out" },
        0.12,
      );
    const camera = scroll(tear, "top 102%", "bottom -8%");
    camera
      .fromTo(
        ".tear span",
        { xPercent: -28 },
        { xPercent: 0, ease: "none", duration: 1 },
        0,
      )
      .from(
        ".tear figure",
        {
          opacity: 0,
          rotation: (i) => (i === 1 ? 36 : -32),
          xPercent: (i) => [145, 0, -145][i],
          yPercent: 90,
          scale: 0.6,
          stagger: 0.06,
          ease: "back.out(1.45)",
          duration: 0.36,
        },
        0,
      )
      .to(
        ".tear figure",
        {
          rotation: (i) => [-32, 23, 45][i],
          yPercent: -115,
          xPercent: (i) => [-52, 0, 60][i],
          stagger: 0.045,
          duration: 0.28,
          ease: "power2.in",
        },
        0.63,
      );
    scroll(letter).fromTo(
      ".paperfold",
      { rotationX: -85 },
      { rotationX: 0, ease: "power2.out" },
    );
  }
  // Send a paper plane over the folded envelope on the last beat.
  const plane = make(
    "div",
    "plane",
    '<svg viewBox="0 0 180 140"><path d="M5 43 175 7 65 130 54 75Z" fill="#fff8e6"/><path d="M65 130 74 87 175 7 54 75Z" fill="#ff80c9"/><path d="M74 87 65 130 104 100Z" fill="#111637"/><path d="M74 87 175 7 146 125Z" fill="#ffe123"/></svg>',
  );
  letter.append(plane);
  if (!reduced) {
    scroll(letter, "top bottom", "center 12%")
      .fromTo(
        plane,
        { x: "-67vw", y: "12vh", rotate: 21, scale: 0.55 },
        {
          x: "-22vw",
          y: "-7vh",
          rotate: -12,
          scale: 1,
          ease: "power1.out",
          duration: 0.45,
        },
      )
      .to(plane, {
        x: "20vw",
        y: "4vh",
        rotate: 39,
        scale: 1.32,
        duration: 0.37,
        ease: "none",
      })
      .to(plane, {
        x: "67vw",
        y: "-23vh",
        rotate: -12,
        scale: 2,
        ease: "power1.in",
        duration: 0.36,
      });
  }
  const quiz = make(
    "button",
    "quiz",
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 15 11-12q1-1 2 0l3 3q1 1 0 2L9 19l-6 2zM5 15l4 4m5-14 5 5M12 21h9"/></svg>Try a brief',
  );
  $(".stop article").append(quiz);
  quiz.onclick = () => {
    open(
      '<h3>Gen Z left the chat.</h3><p>Sales are down among younger shoppers. What would you do first?</p><div class="actions quizChoices">' +
        ["Make a TikTok", "Change the packaging", "Ask why they left"]
          .map((s) => '<button class="pill">' + s + "</button>")
          .join("") +
        '</div><div class="answer" role="status"></div>',
    );
    rememberPanel({ view: "quiz" });
    all(".quizChoices button").forEach(
      (b, i) =>
        (b.onclick = () => {
          $(".answer").innerHTML =
            pic(["hmm", "think", "laugh"][i], "mini") +
            [
              "A dance trend? What if they just can’t find us in stores?",
              "I love a makeover. Do we know the box is the problem?",
              "Yep. I’d talk to people who switched and ask them to walk me through their last purchase.",
            ][i];
          if (i === 2) {
            pop(820);
            $(".answer").insertAdjacentHTML(
              "beforeend",
              '<button class="quizLink" data-pick="2">Explore the SCENTIE survey →</button>',
            );
          }
        }),
    );
  };
  const messages = make(
    "div",
    "messages",
    "<small>Agency life, reenacted</small>" +
      ["Can we make the logo bigger?", "Sure. Which version?", "The first one."]
        .map((s) => "<b>" + s + "</b>")
        .join(""),
  );
  $(".workload").before(messages);
  // One dot represents exactly one member of this specific team.
  all(".ticket").forEach((el, i) => {
    const count = [6, 29, 34][i];
    const chart = make(
      "div",
      "crew",
      print(count, () => "<i></i>"),
    );
    chart.setAttribute("aria-hidden", "true");
    el.querySelector("article p").before(chart);
    if (i === 2)
      el.querySelector(".stats div:last-child").append(make("span", "meter"));
    if (!reduced) {
      scroll(chart, "top 97%", "top 60%").from(chart.children, {
        stagger: 0.021,
        y: 35,
        scale: 0,
        rotation: -45,
        ease: "back.out",
      });
    }
  });
  if (!reduced) {
    scroll(messages, "top 94%", "bottom 64%").from(".messages b", {
      scale: 0.3,
      xPercent: (i) => (i === 1 ? 40 : -40),
      opacity: 0,
      stagger: 0.36,
      ease: "back.out",
    });
    scroll(".meter", "top 98%", "top 71%").from(".meter", {
      scaleX: 0,
      ease: "power2.out",
    });
  }
  // Work index is also the non-linear route through the scroll story.
  const scenes = all(".case"),
    work = $("#works");
  let reel;
  function seek(key) {
    const i = projects.findIndex(([id]) => id === key);
    if (i === -1) return false;
    if (reel) {
      const st = reel.scrollTrigger;
      // Dialog focus restoration can finish a frame after close(). Keep the
      // scroll position and ScrollTrigger's cached progress in sync.
      const place = () => {
        if (reel?.scrollTrigger !== st) return;
        st.getTween(true)?.kill();
        st.scroll(
          st.start +
            ((st.end - st.start) * (1.66 + i * 1.25)) / reel.duration(),
        );
        ST.update();
        st.getTween()?.progress(1);
        reel.progress(st.progress, false);
      };
      place();
      requestAnimationFrame(place);
    } else {
      const place = () =>
        window.scrollTo({
          top: scrollY + scenes[i].getBoundingClientRect().top,
          behavior: "instant",
        });
      place();
      requestAnimationFrame(() => {
        place();
        ST.update();
      });
    }
    return true;
  }
  const index = () => {
    const topics = projects.map(([id]) => notes[id].topic);
    const previews = projects
      .map(
        ([id, n, question, , , color], i) =>
          `<figure style="--caseTone:${color}" ${i ? "hidden" : ""}><button class="previewCase" tabindex="-1" data-pick="${i}" aria-label="Open ${n}"><img alt="" class="feature" src="${decks[id].slides[0].src}"></button>${pic(props[i])}<figcaption>${question}</figcaption></figure>`,
      )
      .join("");
    open(
      `<div class="pick"><h3>Project index</h3><div class="catalog"><div class="workIndex">${projects
        .map(
          ([id, n, , , role, color], i) =>
            `<button data-pick="${i}" style="--caseTone:${color}"><span class="folioNo">0${i + 1}</span><img alt="" src="${thumb(decks[id].slides[0].src)}"><span class="entry">${n}<small>${topics[i]}</small></span><span class="go" aria-hidden="true">→</span></button>`,
        )
        .join(
          "",
        )}</div><div class="sample">${previews}</div></div><div class="also"><a href="#experience"><img alt="" src="${base}mini/write.webp">BigCamp <small>Agency work</small></a><a href="#events"><img alt="" src="${base}props/shout.webp">Margroup <small>Events</small></a></div></div>`,
    );
    rememberPanel({ view: "index" });
    $("#panel").setAttribute("aria-label", "Project index");
    const entries = all(".workIndex button"),
      pics = all(".sample figure");
    function peek(i) {
      entries.forEach((b, k) => {
        b.classList.toggle("chosen", k === i);
        pics[k].hidden = k !== i;
      });
    }
    entries.forEach((b, i) => {
      b.onpointerenter = b.onfocus = () => peek(i);
    });
    peek(0);
  };
  $(".fast").onclick = index;
  $("#ideas").onclick = index;
  $("#menu").addEventListener("click", () => {
    const digital = $(".openCV").cloneNode(false);
    digital.className = "digital";
    digital.innerHTML = '<span aria-hidden="true">09</span>Digital CV';
    $("nav").append(digital);
    const cv = $(".profileLink").cloneNode(false),
      play = make("button", "shortcut", "Unsupervised Quý ✳");
    cv.className = "shortcut";
    cv.textContent = "CV (PDF)";
    $("nav").after(cv, play);
    play.onclick = playground;
  });
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-pick]");
    if (!b) return;
    if ($("#panel").open) await dismiss();
    const i = Number(b.dataset.pick);
    mark(projects[i][0]);
    seek(projects[i][0]);
    // The scroll timeline only enables a case once its reveal has started.
    const target = scenes[i];
    if (target.inert) {
      const enabled = new MutationObserver(() => {
        if (target.inert) return;
        enabled.disconnect();
        target.querySelector(".thinking").focus({ preventScroll: true });
      });
      enabled.observe(target, { attributes: true, attributeFilter: ["inert"] });
      setTimeout(() => enabled.disconnect(), 500);
    } else {
      target.querySelector(".thinking").focus({ preventScroll: true });
    }
  });
  const shortcuts = make(
    "div",
    "keyboardCases",
    names
      .map((n, i) => '<button data-pick="' + i + '">' + n + "</button>")
      .join(""),
  );
  $(".desk").after(shortcuts);
  const deskTrack = make("div", "deskTrack");
  $(".desk").before(deskTrack);
  deskTrack.append($(".desk"));
  $(".files").innerHTML = names
    .map(
      (n, i) =>
        '<button data-pick="' + i + '">' + pic(props[i]) + n + "</button>",
    )
    .join("");
  const tabs = make(
    "div",
    "tabs",
    names
      .map((n, i) => '<button data-pick="' + i + '">' + n + "</button>")
      .join(""),
  );
  $(".cinema").append(tabs);
  const colors = ["#ff9bcb", "#85ddff", "#cabaff", "#a1f5ca"];
  scenes.forEach((scene, i) => {
    const id = projects[i][0],
      slides = decks[id].slides;
    const preview = make(
      "div",
      "contactSheet",
      notes[id].evidence
        .map(
          ([page, label]) =>
            `<button data-deck="${id}" data-slide="${page - 1}" aria-label="See slide ${page}, ${label}"><img loading="lazy" alt="" src="${thumb(slides[page - 1].src)}"><span>${label}</span></button>`,
        )
        .join(""),
    );
    scene.querySelector(".visual").append(preview);
    scene.style.setProperty("--world", colors[i]);
    const art = make(
      "div",
      "world",
      print(i === 3 ? 14 : 8, (j) =>
        i === 3
          ? "<i>" + (j + 1) + "</i>"
          : i === 0 && j % 3 === 0
            ? pic("berry")
            : "<i></i>",
      ),
    );
    art.setAttribute("aria-hidden", "true");
    scene.append(art);
    if (i === 1) {
      const r = make(
        "label",
        "balance",
        '<span>Joining in</span><input type="range" aria-label="Balance a night out" value="50"><span>Staying in control</span><output>A night worth remembering.</output>',
      );
      scene.querySelector("article").append(r);
      r.querySelector("input").oninput = (e) => {
        const v = +e.target.value;
        r.querySelector("output").value =
          v < 36
            ? "I want to be part of the night."
            : v > 64
              ? "I want to remember it tomorrow."
              : "A night worth remembering.";
        art.style.translate = (v - 50) * 0.28 + "% 0";
      };
    }
    if (i === 3)
      scene
        .querySelector("article>b")
        .insertAdjacentHTML(
          "afterend",
          '<span class="diary">14-day diary</span>',
        );
  });
  $(".keybed").innerHTML = [14, 14, 13, 12, 8]
    .map((n) => "<div>" + print(n, () => "<i></i>") + "</div>")
    .join("");
  // The keyboard is fixed to the body. Only the display folds at the hinge.
  function openLaptop(timeline, duration, scale) {
    return timeline
      .fromTo(
        ".chassis",
        { rotationX: -22, rotationY: -14 },
        { rotationX: -13, rotationY: 0, duration, ease: "none" },
        0,
      )
      .fromTo(
        ".lid",
        { rotationX: -32 },
        { rotationX: 16, duration, ease: "none" },
        0,
      )
      .to(
        ".computer",
        { yPercent: -7, y: 0, rotation: 0, scale, duration, ease: "none" },
        0,
      );
  }
  if (!reduced) {
    const mm = g.matchMedia();
    mm.add(
      "(min-width: 1040px) and (min-height: 710px) and (max-aspect-ratio: 2/1)",
      () => {
        work.classList.add("playing");
        const duration = 5.63;
        // Only settle in the short wipe between cases. The reading ranges stay free.
        const tl = (reel = g.timeline({
          scrollTrigger: {
            trigger: work,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.1,
            snap: {
              delay: 0.12,
              duration: { min: 0.12, max: 0.24 },
              ease: "power2.out",
              inertia: false,
              snapTo(progress) {
                if ($("#panel").open) return progress;
                const time = progress * duration;
                for (let i = 0; i < 4; i++) {
                  const end = 1.62 + 1.25 * i;
                  const start = end - (i === 0 ? 0.62 : 0.48);
                  if (time > start && time < end)
                    return (time < (start + end) / 2 ? start : end) / duration;
                }
                return progress;
              },
            },
          },
        }));
        const desk = $(".desk");
        openLaptop(tl, 0.64, 1.24)
          .to(
            ".pitch",
            { yPercent: -110, opacity: 0, scale: 0.8, duration: 0.48 },
            0,
          )
          .to(".hint", { opacity: 0, duration: 0.25 }, 0)
          .to("#ideas", { scale: 1.65, autoAlpha: 0, duration: 0.24 }, 0.43)
          .from(
            ".files button",
            {
              scale: 0.15,
              autoAlpha: 0,
              rotate: 15,
              stagger: 0.048,
              ease: "back.out",
              duration: 0.25,
            },
            0.54,
          )
          .to(
            ".files,.finder",
            { scale: 1.42, autoAlpha: 0, duration: 0.28 },
            1.01,
          )
          .to(
            ".computer",
            { scale: 3.8, duration: 0.58, ease: "power3.in" },
            0.89,
          )
          .to(".screen", { backgroundColor: colors[0], duration: 0.21 }, 1.04)
          .fromTo(
            scenes[0],
            { clipPath: "inset(50% 50% round 80px)" },
            { clipPath: "inset(0% 0% round 0px)", duration: 0.53 },
            1.03,
          )
          .to(desk, { autoAlpha: 0, duration: 0.01 }, 1.56)
          .from(tabs, { autoAlpha: 0, y: 34, duration: 0.2 }, 1.4);
        const masks = [
          [
            "polygon(0 110%,25% 130%,50% 115%,75% 130%,100% 110%,100% 140%,0 140%)",
            "polygon(0 -30%,25% -10%,50% -25%,75% -10%,100% -30%,100% 100%,0 100%)",
          ],
          ["circle(0vmax at 21% 46%)", "circle(126vmax at 21% 46%)"],
          [
            "polygon(103% 0,135% 100%,140% 100%,140% 0)",
            "polygon(-40% 0,-5% 100%,100% 100%,100% 0)",
          ],
        ];
        scenes.forEach((s, i) => {
          const enter = 1.59 + i * 1.25;
          const speed = i ? 0.55 : 1;
          if (i) {
            const [a, b] = masks[i - 1];
            tl.fromTo(
              s,
              { clipPath: a },
              { clipPath: b, duration: 0.73 * speed, ease: "power2.inOut" },
              enter - 0.81 * speed,
            )
              .to(
                scenes[i - 1].querySelector("article"),
                {
                  yPercent: i === 1 ? -70 : 0,
                  xPercent: i === 3 ? -80 : 0,
                  scale: 0.7,
                  opacity: 0,
                  duration: 0.5 * speed,
                },
                enter - 0.79 * speed,
              )
              .to(
                scenes[i - 1].querySelector(".visual"),
                {
                  scale: 1.48,
                  rotation: i % 2 ? 17 : -12,
                  duration: 0.58 * speed,
                },
                enter - 0.81 * speed,
              );
          }
          tl.from(
            s.querySelector(".poster"),
            {
              rotation: i % 2 ? 28 : -23,
              yPercent: 55,
              scale: 0.46,
              duration: 0.54 * speed,
              ease: "back.out(1.2)",
            },
            enter - 0.55 * speed,
          )
            .from(
              s.querySelector("article"),
              {
                opacity: 0,
                xPercent: i % 2 ? 32 : -32,
                duration: 0.38 * speed,
              },
              enter - 0.39 * speed,
            )
            .from(
              s.querySelector(".object"),
              {
                scale: 0,
                rotation: -150,
                ease: "back.out",
                duration: 0.42 * speed,
              },
              enter - 0.37 * speed,
            )
            .from(
              s.querySelector(".world").children,
              {
                scale: 0,
                rotation: -60,
                stagger: 0.022 * speed,
                duration: 0.28 * speed,
                ease: "back.out",
              },
              enter - 0.42 * speed,
            );
        });
        tl.to(work, { duration: 0.01 }, duration - 0.01);
        let active;
        function sync() {
          const time = tl.time(),
            i =
              time < 1.29
                ? -1
                : Math.max(0, Math.min(3, Math.floor((time - 1.38) / 1.25)));
          if (i === active) return;
          active = i;
          desk.inert = i >= 0;
          tabs.inert = i < 0;
          scenes.forEach((s, j) => {
            s.inert = i !== j;
            tabs.children[j].setAttribute("aria-current", i === j);
          });
        }
        tl.eventCallback("onUpdate", sync);
        sync();
        return () => {
          reel = null;
          work.classList.remove("playing");
          [...scenes, desk, tabs].forEach((e) => (e.inert = false));
        };
      },
    );
    mm.add(
      {
        narrow:
          "not all and (min-width: 1040px) and (min-height: 710px) and (max-aspect-ratio: 2/1)",
        short: "(max-height:569px)",
      },
      (ctx) => {
        if (!ctx.conditions.short) {
          const mini = scroll(deskTrack, "top top", "bottom bottom", 0.15);
          openLaptop(mini, 0.4, 1.04)
            .to(".pitch,.hint", { opacity: 0, y: -100, duration: 0.29 }, 0)
            .to("#ideas", { scale: 1.8, autoAlpha: 0, duration: 0.17 }, 0.23)
            .from(
              ".files button",
              {
                autoAlpha: 0,
                scale: 0.1,
                stagger: 0.05,
                duration: 0.18,
                ease: "back.out",
              },
              0.33,
            )
            .to(".files,.finder", { autoAlpha: 0, duration: 0.15 }, 0.72)
            .to(".screen", { backgroundColor: colors[0], duration: 0.15 }, 0.77)
            .to(
              ".computer",
              { scale: 6.6, duration: 0.37, ease: "power3.in" },
              0.68,
            );
        } else {
          g.set(".files", { autoAlpha: 0 });
        }
        scenes.forEach((s, i) => {
          if (i > 0)
            scroll(s, "top bottom", "top 53%", true).fromTo(
              s,
              {
                clipPath: [
                  "",
                  "ellipse(85% 0% at 50% 0%)",
                  "circle(0vmax at 82% 10%)",
                  "polygon(0 0,100% 0,100% 0,0 0)",
                ][i],
              },
              {
                clipPath: [
                  "",
                  "ellipse(150% 160% at 50% 0%)",
                  "circle(170vmax at 82% 10%)",
                  "polygon(0 0,100% 0,100% 150%,0 110%)",
                ][i],
                ease: "power1.out",
              },
            );
          scroll(s, "top 99%", "top 19%")
            .from(s.querySelector("article"), {
              y: 54,
              rotation: i % 2 ? 5 : -5,
              duration: 0.55,
            })
            .from(
              s.querySelector(".poster"),
              {
                rotateX: i % 2 ? 48 : 0,
                rotateY: i % 2 ? 0 : -48,
                transformPerspective: 800,
                scale: 0.66,
                duration: 0.7,
              },
              0.12,
            )
            .from(
              s.querySelector(".world").children,
              { scale: 0, stagger: 0.03 },
              0,
            );
        });
      },
    );
  }
  function playground() {
    open(
      '<h3>Unsupervised Quý</h3><p>Drag a sticker. I’ll pick up the pieces.</p><div class="toys">' +
        ["berry", "shout", "scent", "ask", "care", "bag", "gold", "citrus"]
          .map(
            (n) =>
              '<button aria-label="Toss ' + n + '">' + pic(n) + "</button>",
          )
          .join("") +
        '</div><button class="shortcut">Clean up my mess ↻</button>',
    );
    rememberPanel({ view: "play" });
    const box = $(".toys");
    let raf;
    const bodies = [...box.children].map((node, i) => {
      const b = { node, i };
      function launch() {
        if (reduced) {
          b.x = Math.random() * box.clientWidth;
          b.y = Math.random() * box.clientHeight;
          draw(b);
          return;
        }
        b.vx = (Math.random() - 0.5) * 26;
        b.vy = -12 - Math.random() * 6;
        pop(340 + 55 * i);
        run();
      }
      node.onpointerdown = (e) => {
        node.setPointerCapture(e.pointerId);
        b.grab = true;
        b.moved = false;
        b.px = e.clientX;
        b.py = e.clientY;
        b.vx = b.vy = 0;
      };
      node.onpointermove = (e) => {
        if (!b.grab) return;
        b.moved = true;
        b.vx = e.clientX - b.px;
        b.vy = e.clientY - b.py;
        b.x += b.vx;
        b.y += b.vy;
        b.px = e.clientX;
        b.py = e.clientY;
        draw(b);
      };
      node.onlostpointercapture = () => {
        b.grab = false;
        run();
      };
      node.onclick = (e) => {
        if (!b.moved || !e.detail) launch();
      };
      return b;
    });
    function draw(b) {
      b.x = g.utils.clamp(0, box.clientWidth - b.node.offsetWidth, b.x);
      b.y = g.utils.clamp(0, box.clientHeight - b.node.offsetHeight, b.y);
      b.node.style.transform =
        "translate(" + b.x + "px," + b.y + "px) rotate(" + b.a + "deg)";
    }
    function step() {
      raf = null;
      if (!box.isConnected) return;
      let more = false;
      for (const b of bodies) {
        if (b.grab || (!b.vx && !b.vy)) continue;
        b.vy += 0.62;
        b.x += b.vx;
        b.y += b.vy;
        b.a += b.vx;
        if (b.x < 0 || b.x + b.node.offsetWidth > box.clientWidth)
          b.vx *= -0.74;
        if (b.y < 0) b.vy = Math.abs(b.vy);
        if (b.y + b.node.offsetHeight >= box.clientHeight) {
          b.vy = Math.abs(b.vy) < 1.7 ? 0 : -0.62 * Math.abs(b.vy);
          b.vx *= 0.83;
          if (Math.abs(b.vx) < 0.15) b.vx = 0;
        }
        draw(b);
        more = true;
      }
      if (more) run();
    }
    function run() {
      if (!raf && !reduced) raf = requestAnimationFrame(step);
    }
    function reset() {
      bodies.forEach((b) => {
        b.x =
          (box.clientWidth * ((b.i % 4) + 0.5)) / 4 - b.node.offsetWidth / 2;
        b.y =
          (box.clientHeight * (Math.floor(b.i / 4) + 0.5)) / 2 -
          b.node.offsetHeight / 2;
        b.a = b.i % 2 ? 12 : -12;
        b.vx = b.vy = 0;
        draw(b);
      });
    }
    reset();
    $(".toys+.shortcut").onclick = reset;
  }
  return seek;
}
