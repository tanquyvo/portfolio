const $ = (selector) => document.querySelector(selector);
const menu = $("#menu");
const dialog = $("#links");
menu.addEventListener("click", () => {
  dialog.showModal();
  menu.setAttribute("aria-expanded", "true");
});
dialog.addEventListener("close", () =>
  menu.setAttribute("aria-expanded", "false"),
);
dialog.addEventListener("click", (event) => {
  const rect = dialog.getBoundingClientRect();
  const outside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;
  if (event.target.closest("a, #close") || (event.target === dialog && outside))
    dialog.close();
});
const flip = $(".flip");
flip.addEventListener("click", () => {
  flip.setAttribute(
    "aria-pressed",
    flip.getAttribute("aria-pressed") !== "true",
  );
});

const rail = $(".chapters");
const track = $(".track");
const links = Array.from(track.children);
const chapters = links.map((link) => $(link.hash));
const timeline = $(".timeline");
const dates = [...timeline.querySelectorAll(".date")];
const bloom = $(".bloom");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let active, frame, lastWidth;
const clamp = (value) => Math.max(0, Math.min(value, 1));

function update() {
  frame = null;
  const bounds = rail.getBoundingClientRect();
  const top = parseFloat(getComputedStyle(rail).top);
  const end = document.documentElement.scrollHeight - innerHeight;
  const marker = Math.max(top + bounds.height + 20, innerHeight * 0.35);
  const next =
    scrollY >= end - 2
      ? links.at(-1)
      : links[
          chapters.findLastIndex(
            (section) => section.getBoundingClientRect().top <= marker,
          )
        ];
  const line = timeline.getBoundingClientRect();
  const progress = clamp(
    (innerHeight * 0.46 - line.top - 12) / (line.height - 12),
  );
  const latest = dates.findLastIndex(
    (date) => date.getBoundingClientRect().top + 12 <= innerHeight * 0.46,
  );
  document.body.classList.toggle("docked", bounds.top <= top + 1);
  rail.style.setProperty("--read", clamp(scrollY / end));
  // Make room for both fixed controls before the rail reaches the header.
  rail.style.setProperty(
    "--compact",
    reduced.matches
      ? Number(bounds.top < 140)
      : clamp((280 - bounds.top) / 150),
  );
  if (!reduced.matches && scrollY < innerHeight)
    bloom.style.rotate = scrollY * 0.08 + "deg";
  timeline.style.setProperty("--travel", progress);
  dates.forEach((date, i) => {
    date.classList.toggle("reached", i <= latest);
    date.classList.toggle("current", i === latest);
  });
  if (next !== active || lastWidth !== innerWidth) {
    lastWidth = innerWidth;
    active?.removeAttribute("aria-current");
    active = next;
    active?.setAttribute("aria-current", "location");
    if (track.scrollWidth > track.clientWidth + 1) {
      const left = active
        ? active.offsetLeft + (active.offsetWidth - track.clientWidth) / 2
        : 0;
      track.scrollTo({
        left,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    }
  }
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}
for (const event of ["scroll", "resize", "pageshow"])
  window.addEventListener(event, schedule, { passive: true });
document.fonts.ready.then(schedule);
update();

const appearances = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      appearances.unobserve(target);
      if (!reduced.matches)
        target.animate(
          [
            { transform: "translateY(18px) scale(.78) rotate(-16deg)" },
            { transform: "none" },
          ],
          { duration: 520, easing: "cubic-bezier(.2,.85,.3,1.25)" },
        );
    }
  },
  { threshold: 0.25 },
);
document
  .querySelectorAll(".prop, .scene img, .projects article > img, #contact img")
  .forEach((image) => appearances.observe(image));

// Keep every activity visible. Only the supporting photographs rotate.
const album = $(".album");
const nav = $(".album-nav");
const prints = Array.from(album.querySelectorAll("figure"));
// Prepare the other three photos only when the album is close to view.
const prepareAlbum = new IntersectionObserver(
  ([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    for (const photo of album.querySelectorAll("figure[hidden] img")) {
      photo.fetchPriority = "low";
      photo.loading = "eager";
    }
  },
  { rootMargin: "400px" },
);
prepareAlbum.observe(album);
let photoIndex = 0;
function turnPage(direction) {
  prints[photoIndex].hidden = true;
  photoIndex = (photoIndex + direction + prints.length) % prints.length;
  const current = prints[photoIndex];
  current.hidden = false;
  nav.querySelector("span").textContent =
    photoIndex + 1 + " / " + prints.length;
  if (!reduced.matches)
    current.animate(
      [
        {
          transform:
            "translateX(" +
            direction * 6 +
            "%) rotate(" +
            direction * 5 +
            "deg)",
          opacity: 0.65,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 310, easing: "cubic-bezier(.22,1,.36,1)" },
    );
}
nav.hidden = false;
nav.firstElementChild.onclick = () => turnPage(-1);
nav.lastElementChild.onclick = () => turnPage(1);
album.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    turnPage(event.key === "ArrowRight" ? 1 : -1);
  }
});
const stack = $(".prints");
let start;
stack.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary) return;
  start = e;
  stack.setPointerCapture(e.pointerId);
});
stack.addEventListener("pointercancel", () => (start = null));
stack.addEventListener("pointerup", (e) => {
  if (!start || e.pointerId !== start.pointerId) return;
  const dx = e.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(36, Math.abs(e.clientY - start.clientY)))
    turnPage(dx < 0 ? 1 : -1);
  start = null;
});
const draw = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      draw.unobserve(target);
      if (reduced.matches) continue;
      target.querySelector(".grade path")?.animate(
        [
          { strokeDasharray: "1", strokeDashoffset: 1 },
          { strokeDasharray: "1", strokeDashoffset: 0 },
        ],
        { duration: 650, easing: "ease-out" },
      );
      target
        .querySelectorAll(".steps img,.apps img,.placing strong")
        .forEach((node, i) => {
          node.animate(
            [
              { transform: "translateY(12px) scale(.82)" },
              { transform: "none" },
            ],
            {
              duration: 370,
              delay: 55 * i,
              easing: "cubic-bezier(.22,1,.36,1)",
            },
          );
        });
    }
  },
  { threshold: 0.3 },
);
document
  .querySelectorAll(".notebook,.steps,.apps,.honors")
  .forEach((el) => draw.observe(el));
