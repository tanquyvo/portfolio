import { thumb } from "./caseNotes.js";
// One viewer for campaign art, project decks, event albums and outcomes.
export function mountViewer(
  root,
  { deck, first, photos, icon, accent, reduced, pop, note, fromNotes, onPage },
) {
  const { slides, name, copy } = deck;
  const badge = icon ? `<img class="albumIcon" src="${icon}" alt="">` : "";
  root.innerHTML = `<div class="album ${photos ? "photos" : ""}">
    <div class="albumHead">${badge}<h3 id="albumTitle"></h3></div>
    <div class="lightbox" tabindex="0" role="region" aria-label="Slide image"><img id="frame" draggable="false"></div>
    <div class="legend"><b id="count" aria-live="polite"></b><span id="caption"></span>
      <button id="full" aria-pressed="false"><span>Expand</span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg></button>
    </div>
    <div class="transport">
      <button id="prev" aria-label="Previous slide">←</button>
      <div class="zoomTools"><button aria-label="Zoom out">−</button><button aria-label="Fit slide">Fit</button><button aria-label="Zoom in">+</button></div>
      <div class="strip" role="group" aria-label="Choose an image"></div>
      <button id="next" aria-label="Next slide">→</button>
    </div>
    <div class="readerInfo">
    ${fromNotes ? '<button class="toNotes">← My thinking</button>' : ""}
    ${deck.sheet ? `<a class="toSheet" href="${deck.sheet}" target="_blank" rel="noopener">Open planning sheet →</a>` : ""}
    ${copy || note ? "<p></p>" : ""}</div></div>`;
  const get = (s) => root.querySelector(s);
  get(".album").style.setProperty("--tone", accent);
  get("#albumTitle").textContent = name;
  if (copy) get("p").textContent = copy;
  if (fromNotes) get(".toNotes").onclick = () => history.back();
  const frame = get("#frame"),
    strip = get(".strip");
  const panel = root.closest("dialog");
  const box = get(".lightbox");
  let current,
    motion,
    scale = 1,
    drag;
  const expanded = () => panel.classList.contains("reading");
  // Zoom the fitted image, keeping panning inside the dialog.
  function zoom(value, centered = true) {
    scale = Math.min(6, Math.max(1, value));
    const aspect = frame.naturalWidth / frame.naturalHeight || 16 / 9;
    const width = Math.min(box.clientWidth, box.clientHeight * aspect) * scale;
    const x = (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth;
    const y = (box.scrollTop + box.clientHeight / 2) / box.scrollHeight;
    frame.style.width = scale === 1 ? "" : width + "px";
    frame.style.height = scale === 1 ? "" : width / aspect + "px";
    box.classList.toggle("magnified", scale > 1);
    box.scrollLeft = centered ? 0 : x * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = centered ? 0 : y * box.scrollHeight - box.clientHeight / 2;
  }
  function toggle() {
    panel.classList.toggle("reading");
    get("#full").setAttribute("aria-pressed", String(expanded()));
    get("#full span").textContent = expanded() ? "Exit" : "Expand";
    panel.scrollTop = 0;
    zoom(expanded() && innerWidth < 600 ? 3 : 1);
    if (!expanded()) center(false);
  }
  get("#full").onclick = toggle;
  const [minus, fit, plus] = get(".zoomTools").children;
  minus.onclick = () => zoom(scale / 1.5, false);
  fit.onclick = () => zoom(1);
  plus.onclick = () => zoom(scale * 1.5, false);
  frame.onload = () => zoom(scale);
  frame.onclick = () => {
    if (!expanded()) toggle();
  };
  frame.ondblclick = () => {
    if (expanded()) zoom(scale > 1 ? 1 : 2, false);
  };
  box.onpointerdown = (e) => {
    if (scale <= 1 || e.pointerType === "touch") return;
    box.setPointerCapture(e.pointerId);
    drag = { x: e.clientX + box.scrollLeft, y: e.clientY + box.scrollTop };
  };
  box.onpointermove = (e) => {
    if (!drag) return;
    box.scrollLeft = drag.x - e.clientX;
    box.scrollTop = drag.y - e.clientY;
  };
  box.onlostpointercapture = () => (drag = null);
  const thumbs = slides.map(({ src, label }, i) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", `Image ${i + 1}, ${label}`);
    button.innerHTML = `<img alt="" loading="lazy" src="${thumb(src)}">`;
    button.onclick = () => select(i);
    strip.append(button);
    return button;
  });
  function center(animate) {
    const thumb = thumbs[current];
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: animate && !reduced ? "smooth" : "instant",
    });
  }
  function select(index, direction = Math.sign(index - current)) {
    const i = (index + slides.length) % slides.length;
    if (i === current) return;
    const initial = current === undefined;
    current = i;
    const { src, label } = slides[i];
    frame.src = src;
    frame.alt = label;
    onPage(i);
    if (note) {
      const caption =
        note.captions[note.evidence.findIndex(([page]) => page === i + 1)];
      get("p").textContent = caption || "";
      if (caption) frame.alt = label + ". " + caption;
    }
    if (expanded()) zoom(scale);
    get("#count").textContent = `${i + 1} / ${slides.length}`;
    get("#caption").textContent = label === name ? "" : label;
    thumbs.forEach((button, j) => {
      button.setAttribute("aria-current", String(i === j));
      button.tabIndex = i === j ? 0 : -1;
    });
    if (strip.contains(document.activeElement))
      thumbs[i].focus({ preventScroll: true });
    center(!initial);
    motion?.cancel();
    if (!initial && !reduced)
      motion = frame.animate(
        [
          { transform: `translateX(${direction * 3.5}%)`, opacity: 0.45 },
          { transform: "translateX(0)", opacity: 1 },
        ],
        { duration: 200, easing: "cubic-bezier(.22,1,.36,1)" },
      );
    pop(330);
  }
  function step(delta) {
    select(current + delta, delta);
  }
  get("#prev").onclick = () => step(-1);
  get("#next").onclick = () => step(1);
  let origin;
  frame.ontouchstart = (e) => {
    origin = scale === 1 && e.touches.length === 1 ? e.touches[0] : null;
  };
  frame.ontouchend = (e) => {
    if (!origin || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - origin.clientX;
    const dy = e.changedTouches[0].clientY - origin.clientY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3)
      step(-Math.sign(dx));
    origin = null;
  };
  select(first);
  return {
    step,
    toggle,
    resize: () => {
      center(false);
      zoom(scale, false);
    },
  };
}
