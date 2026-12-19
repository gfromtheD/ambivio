"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import "./stone-house-scroll-hero.css";

// The provided film has extra frames on the steps and at the glass.
const travel = [
  [0, 0],
  [0.04, 0.35],
  [0.16, 2.5],
  [0.25, 5.7],
  [0.3, 6.25],
  [0.35, 6.9],
  [0.48, 10.9],
  [0.555, 11.2],
  [0.625, 11.45],
  [0.66, 11.85],
  [0.71, 14.2],
  [0.77, 16.1],
  [0.82, 16.9],
  [0.86, 17.6],
  [0.93, 18.75],
  [0.96, 19.85],
  [1, 19.85],
];
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const slopes = travel
  .slice(1)
  .map(([x, y], i) => (y - travel[i][1]) / (x - travel[i][0]));
const tangent = travel.map((_, i) =>
  i === 0
    ? slopes[0]
    : i === slopes.length
      ? slopes[i - 1]
      : (slopes[i - 1] + slopes[i]) / 2,
);
slopes.forEach((s, i) => {
  if (!s) {
    tangent[i] = tangent[i + 1] = 0;
    return;
  }
  const length = Math.hypot(tangent[i] / s, tangent[i + 1] / s);
  if (length > 3) {
    tangent[i] *= 3 / length;
    tangent[i + 1] *= 3 / length;
  }
});
function filmTime(p: number) {
  let i = 0;
  while (i < travel.length - 2 && p > travel[i + 1][0]) i++;
  const [x, y] = travel[i],
    [end, value] = travel[i + 1];
  const h = end - x,
    t = clamp((p - x) / h);
  return (
    y +
    (value - y) * smooth(t) +
    h * t * (1 - t) * ((1 - t) * tangent[i] - t * tangent[i + 1])
  );
}
function fileTime(seconds: number) {
  const n = seconds * 24;
  const frame =
    n +
    2 * Math.min(24, Math.max(0, n - 138)) +
    3 * Math.min(19, Math.max(0, n - 256));
  return (Math.floor(frame) + 0.5) / 24;
}
const posts = [
  [10.9, 0.2, 0.491, 0.745],
  [11, 0.211, 0.497, 0.756],
  [11.1, 0.224, 0.504, 0.768],
  [11.2, 0.229, 0.507, 0.774],
  [11.3, 0.234, 0.51, 0.779],
  [11.45, 0.236, 0.511, 0.78],
];
function post(time: number, index: number) {
  let i = 0;
  while (i < posts.length - 2 && time > posts[i + 1][0]) i++;
  const a = posts[i],
    b = posts[i + 1];
  return (
    a[index] + (b[index] - a[index]) * clamp((time - a[0]) / (b[0] - a[0]))
  );
}
const words = [
  ["Luz", "Natural"],
  ["Textura", "Materiales"],
  ["Estilo", "Mobiliario"],
];
const cues = [
  [-1, -0.5, 0.125, 0.17],
  [0.255, 0.28, 0.32, 0.35],
  [0.385, 0.405, 0.445, 0.475],
  [0.49, 0.51, 0.628, 0.66],
  [0.525, 0.545, 0.628, 0.66],
  [0.56, 0.58, 0.628, 0.66],
  [0.785, 0.805, 0.835, 0.865],
];
function Lines({ rows }: { rows: string[] }) {
  return rows.map((text) => (
    <span className="sh-mask" key={text}>
      <span>{text}</span>
    </span>
  ));
}

export function StoneHouseScrollHero() {
  const section = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const root = section.current,
      v = film.current;
    if (
      !root ||
      !v ||
      reduced ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const frame = root.querySelector<HTMLElement>(".sh-frame")!;
    const blocks = Array.from(
      root.querySelectorAll<HTMLElement>("[data-beat]"),
      (el) => ({
        el,
        lines: Array.from(el.querySelectorAll<HTMLElement>(".sh-mask > span")),
      }),
    );
    const column = matchMedia("(max-width:767px), (max-aspect-ratio:4/3)");
    const narrow = matchMedia("(max-width:767px)");
    let current = -1,
      previous = 0,
      raf = 0,
      target = 0,
      visible = true,
      disposed = false;
    // Only seek once the previous frame has been decoded. Keep the latest target.
    function seek() {
      if (!v || v.readyState < 1 || v.seeking || disposed) return;
      const time = Math.min(target, v.duration - 0.08);
      if (Math.abs(v.currentTime - time) > 0.039) v.currentTime = time;
    }
    function tick(now: number) {
      raf = 0;
      if (!visible || !root || !frame || !v) return;
      const box = root.getBoundingClientRect(),
        h = frame.clientHeight,
        w = frame.clientWidth;
      const range = Math.max(1, box.height - h),
        goal = clamp(-box.top / range);
      const dt = previous ? Math.min(64, now - previous) : 16.7;
      previous = now;
      current =
        current < 0
          ? goal
          : current + (goal - current) * (1 - Math.pow(0.88, dt / 16.7));
      if (Math.abs(current - goal) < 0.0003) current = goal;
      const p = current,
        time = filmTime(p);
      target = fileTime(time);
      seek();
      const push = smooth((p - 0.96) / 0.04);
      v.style.transform =
        "translateY(" +
        -4 * push +
        "px) scale(" +
        (1 + 0.02 * push + 0.005 * clamp((-box.top - range) / h)) +
        ")";
      const zone = (a: number, b: number, c: number, d: number) =>
        smooth((p - a) / (b - a)) * (1 - smooth((p - c) / (d - c)));
      const shade =
        (narrow.matches ? 0.22 : 0.06) * zone(-1, 0, 0.14, 0.19) +
        (narrow.matches ? 0.32 : 0.08) * zone(0.22, 0.26, 0.335, 0.37) +
        (column.matches ? 0.35 : 0.1) * zone(0.34, 0.4, 0.64, 0.69) +
        0.25 * zone(0.74, 0.795, 0.855, 0.93);
      frame.style.setProperty("--shade", String(shade));
      frame.style.setProperty(
        "--join",
        String(smooth((-box.top - range + 0.62 * h) / (0.62 * h))),
      );
      blocks.forEach(({ el, lines }, i) => {
        const [a, b, c, d] = cues[i];
        const enter = smooth((p - a) / (b - a)),
          exit = smooth((p - c) / (d - c));
        let opacity = enter * (1 - exit);
        if (i === 3 || i === 4) {
          const start = i === 3 ? 0.525 : 0.56;
          opacity *= 1 - 0.7 * zone(start, start + 0.02, 0.592, 0.607);
        }
        el.style.opacity = String(opacity);
        if (!opacity) return;
        const x =
          i >= 3 && i <= 5 && !column.matches
            ? (post(time, i - 2) - posts[5][i - 2]) * Math.max(w, (h * 16) / 9)
            : 0;
        el.style.transform =
          "translate3d(" + x + "px," + ((1 - enter) * 14 - exit * 8) + "px,0)";
        el.style.filter = exit > 0.02 ? "blur(" + exit * 1.5 + "px)" : "none";
        lines.forEach((line, j) => {
          line.style.transform =
            "translateY(" +
            (1 - smooth((p - a - j * 0.006) / (b - a))) * 108 +
            "%)";
        });
      });
      if (current !== goal) queue();
    }
    function queue() {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          previous = 0;
          queue();
        }
      },
      { rootMargin: "35% 0px" },
    );
    observer.observe(root);
    const wake = () => {
      if (v.readyState >= 2 || disposed) return;
      v.muted = true;
      v.defaultMuted = true;
      void v
        .play()
        .then(() => {
          v.pause();
          seek();
        })
        .catch(() => {});
    };
    v.addEventListener("seeked", seek);
    v.addEventListener("loadeddata", seek);
    let triedFallback = false;
    const fail = () => {
      if (!triedFallback) {
        triedFallback = true;
        v.src = v.src.endsWith(".mp4") ? "/videos/house.webm" : "/videos/house.mp4";
        wake();
      } else {
        root.classList.add("sh-static");
      }
    };
    v.addEventListener("error", fail);
    v.src = v.canPlayType('video/mp4; codecs="avc1.640032"')
      ? "/videos/house.mp4"
      : "/videos/house.webm";
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });
    queue();
    wake();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      v.removeEventListener("seeked", seek);
      v.removeEventListener("loadeddata", seek);
      v.removeEventListener("error", fail);
      v.pause();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [reduced]);

  return (
    <section
      id="producto"
      className="stone-house"
      ref={section}
      aria-label="Ambivio · Interiorismo virtual"
    >
      <div className="sh-frame">
        {!reduced && (
          <video
            ref={film}
            className="sh-film"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            poster="/videos/first.webp"
            aria-hidden="true"
          />
        )}
        <div className="sh-exposure" aria-hidden="true" />
        <h1 aria-label="Un espacio. Distintos futuros." className="sh-first" data-beat="">
          <Lines rows={["Un espacio.", "Distintos futuros."]} />
        </h1>
        <div className="sh-step" data-beat="">
          <small>01 / Fotografía</small>
          <p>
            <Lines rows={["Empieza con una foto", "de la estancia vacía."]} />
          </p>
        </div>
        <small className="sh-roof" data-beat="">
          02 / Elige cómo amueblarla
        </small>
        {words.map(([word, label], i) => (
          <div className={"sh-word sh-w" + i} key={word} data-beat="">
            <strong>
              <Lines rows={[word]} />
            </strong>
            <small>{label}</small>
          </div>
        ))}
        <div className="sh-pool" data-beat="">
          <small>03 / Compara las propuestas</small>
          <p>
            <Lines rows={["¿Qué estilo encaja", "en esta casa?"]} />
          </p>
        </div>
        <div className="sh-handover" aria-hidden="true" />
      </div>
    </section>
  );
}
