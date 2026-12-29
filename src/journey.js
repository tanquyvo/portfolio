export function mount(gsap, ScrollTrigger, reduced, base, pop) {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const prop = (name, cls = "") =>
    `<img alt="" class="${cls}" src="${base}props/${name}.webp">`;
  const data = [
    [
      ["6", "logistics leads & crew"],
      ["3,000+", "registrations"],
      ["990+", "gala guests"],
    ],
    [
      ["29", "team members"],
      ["1,700+", "freshmen"],
      ["~70%", "attendance growth YoY"],
    ],
    [
      ["34", "team members"],
      ["1,700+", "attendees"],
      ["80%", "satisfaction"],
    ],
    [
      ["5", "departments"],
      ["₫3B", "proposed budget"],
    ],
    [
      ["18–27", "target age"],
      ["3", "campaign phases"],
    ],
    [
      ["113", "survey responses"],
      ["77%", "purchase intent (3 months)"],
    ],
    [
      ["14", "days per diary"],
      ["1,000+", "entries targeted"],
    ],
  ];
  data[0][0][1] = "logistics team members";

  const copy = [
    "I led logistics, designed gift sets and helped manage registration and Gala Night.",
    "I led our team through rehearsals, coordinated partners and mapped the day around how freshmen would move through campus.",
    "I led the event team, briefed speakers and coordinated training and gifts. The competition reached over 4,000 people online and offline.",
    "I led consumer research and brought five teams together around one launch plan, from first taste to store shelves.",
    "I studied how price and the fear of missing out shaped young adults’ choices on a night out in central Vietnam.",
    "I planned bundles and pricing, then coded our mood-based shop in HTML, CSS and JavaScript.",
    "I looked at how young adults decide whether to trust a new skincare routine and helped shape our three-month campaign.",
  ];
  all(".ticket,.case").forEach((el, i) => {
    const p = el.querySelector("article p");
    p.textContent = copy[i];
    const stats =
      '<div class="stats">' +
      data[i].map(([n, l]) => "<div><b>" + n + "</b>" + l + "</div>").join("") +
      "</div>";
    if (i < 3) {
      p.insertAdjacentHTML("beforebegin", stats);
      el.querySelector("article>b").insertAdjacentHTML(
        "beforebegin",
        '<span class="passNum">0' + (i + 1) + "</span>",
      );
    } else {
      el.querySelector(".visual").insertAdjacentHTML(
        "afterbegin",
        prop(["berry", "citrus", "scent", "care"][i - 3], "object"),
      );
      el.querySelector(".visual").insertAdjacentHTML("beforeend", stats);
    }
  });
  const tools = [
    "canva",
    "photoshop",
    "capcut",
    "google-workspace",
    "microsoft-365",
    "jira",
    "vscode",
    "wordpress",
  ];
  $(".dock").innerHTML = tools
    .map((t, i) => {
      let name = [
        "Canva",
        "Photoshop",
        "CapCut",
        "Workspace",
        "Microsoft 365",
        "Jira",
        "VS Code",
        "WordPress",
      ][i];
      return `<figure><img loading="lazy" decoding="async" src="${base}assets/tools/${t}.webp" alt=""><figcaption>${name}</figcaption></figure>`;
    })
    .join("");
  $(".map").insertAdjacentHTML(
    "beforeend",
    '<svg class="trail" viewBox="0 0 300 200" preserveAspectRatio="none"><path d="M26 52 C95 -6 87 92 130 52 S232 95 189 111 S142 191 228 152" stroke="currentColor" fill="none" stroke-dasharray="1 1.5" stroke-width=".5"/></svg>',
  );
  $("#events h2").insertAdjacentHTML("afterend", prop("shout", "trumpet"));
  $("#about .art").insertAdjacentHTML("beforeend", prop("ask", "scope"));
  $("#contact h2").insertAdjacentHTML("beforebegin", prop("mail", "letter"));
  // Section seams follow the same Bezier as their moving type.
  function seam(el, top, bottom, words, accent, flip = false) {
    const key = "curve" + el.id,
      d = flip
        ? "M-80 88 C220 239 480 -20 850 106 S1220 158 1510 50"
        : "M-80 134 Q290 -1 675 119 T1510 76";
    const path = words
      ? '<path d="' +
        d +
        '" id="' +
        key +
        '" fill="none" stroke="' +
        accent +
        '" stroke-width="82"/><text dy="18"><textPath href="#' +
        key +
        '" startOffset="-12%">' +
        (words + "  ✳  ").repeat(8) +
        "</textPath></text>"
      : "";
    el.insertAdjacentHTML(
      "beforebegin",
      `<div class="seam" style="background:${top}" aria-hidden="true"><svg viewBox="0 0 1440 225" preserveAspectRatio="none"><path fill="${bottom}" d="${d} L1510 245 H-80 Z"/>${path}</svg></div>`,
    );
    const band = el.previousElementSibling;
    if (!reduced && words)
      gsap.fromTo(
        band.querySelector("textPath"),
        { attr: { startOffset: flip ? "-34%" : "-8%" } },
        {
          attr: { startOffset: flip ? "-8%" : "-34%" },
          ease: "none",
          scrollTrigger: {
            trigger: band,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.2,
          },
        },
      );
  }
  const lime = "#c1fa37",
    ink = "#111637",
    paper = "#fff8e6",
    blue = "#3047ee",
    orange = "#ff683e",
    pink = "#ffeefa";
  seam($("#mind"), blue, "url(#twosides)", "WHAT IF?   BUT WHY?", lime, true);
  $("#mind")
    .previousElementSibling.querySelector("svg")
    .insertAdjacentHTML(
      "afterbegin",
      '<defs><linearGradient id="twosides"><stop offset="50%" stop-color="#7438ed"/><stop offset="50%" stop-color="#fff8e6"/></linearGradient></defs>',
    );
  seam(
    $("#education"),
    "linear-gradient(90deg,#7438ed 50%,#fff8e6 50%)",
    "#ffda18",
    null,
    "#ff84ce",
  );
  $("#mind input").addEventListener("input", (e) => {
    const x = e.target.value + "%";
    all("#twosides stop").forEach((stop) => stop.setAttribute("offset", x));
    $("#education").previousElementSibling.style.background =
      "linear-gradient(90deg,#7438ed " + x + ",#fff8e6 " + x + ")";
  });

  seam($("#works"), pink, ink, "FROM BACKSTAGE TO THE BRIEF", "#ffda18");

  seam($("#last"), "#a1f5ca", paper, "ONE LAST THING", "#ff84ce");

  const stage = $("#toolkit"),
    nav = all(".route button"),
    stops = all(".stop");
  if (!reduced) {
    gsap.matchMedia().add("(min-height: 620px)", () => {
      stage.classList.add("moving");
      const track = $(".map"),
        view = $(".journey");
      const path = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.32,
        },
        onUpdate() {
          let t = path.time(),
            index = t < 1 ? 0 : t < 2.52 ? 1 : 2;
          nav.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
        },
      });
      path
        .to(
          track,
          { xPercent: -100 / 3, duration: 1, ease: "power2.inOut" },
          0.46,
        )
        .to(
          track,
          {
            xPercent: -200 / 3,
            yPercent: -50,
            duration: 1.1,
            ease: "power2.inOut",
          },
          1.97,
        )
        .to(view, { duration: 0.48 }, 3.07);
      stops.forEach((stop, i) =>
        path.fromTo(
          stop.querySelector("img"),
          { rotation: -20, scale: 0.76 },
          { rotation: 9, scale: 1, ease: "back.out", duration: 0.68 },
          [0, 1.08, 2.65][i],
        ),
      );
      nav.forEach(
        (b, i) =>
          (b.onclick = () => {
            const st = path.scrollTrigger;
            window.scrollTo({
              top: st.start + (st.end - st.start) * [0.09, 0.48, 0.94][i],
              behavior: "smooth",
            });
            pop(430 + i * 100);
          }),
      );
      return () => stage.classList.remove("moving");
    });
    gsap.from(".dock figure", {
      y: 65,
      scale: 0.3,
      stagger: 0.06,
      ease: "back.out",
      scrollTrigger: {
        trigger: stage,
        start: "top 42%",
        toggleActions: "play none none reverse",
      },
    });
    gsap.from(".workload div", {
      rotation: -10,
      scale: 0.2,
      stagger: 0.17,
      ease: "back.out",
      scrollTrigger: {
        trigger: ".workload",
        start: "top 91%",
        end: "center 60%",
        scrub: 0.3,
      },
    });
    gsap.from(".letter", {
      xPercent: -260,
      yPercent: -160,
      rotation: -140,
      scale: 0.24,
      scrollTrigger: {
        trigger: "#contact",
        start: "top bottom",
        end: "top 5%",
        scrub: 0.28,
      },
    });
    gsap.from("#contact h2", {
      y: 90,
      scale: 0.55,
      rotation: 6,
      ease: "back.out",
      scrollTrigger: {
        trigger: "#contact",
        start: "top 75%",
        end: "top 12%",
        scrub: 0.2,
      },
    });
    gsap.to("#coffee img", {
      rotate: 22,
      yPercent: 26,
      scrollTrigger: {
        trigger: "#last",
        start: "center center",
        end: "bottom top",
        scrub: 0.3,
      },
    });
    all(".ticket").forEach((ticket, i) => {
      gsap.from(ticket, {
        rotation: i % 2 ? -7 : 7,
        scale: 0.88,
        xPercent: i % 2 ? -15 : 15,
        scrollTrigger: {
          trigger: ticket,
          start: "top bottom",
          end: "top 25%",
          scrub: 0.24,
        },
      });
      gsap.from(ticket.querySelectorAll(".stats b"), {
        scale: 0.2,
        rotate: -10,
        ease: "back.out",
        stagger: 0.09,
        scrollTrigger: {
          trigger: ticket.querySelector(".stats"),
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }
}
