"use client";
import { useId, useRef, useLayoutEffect } from "react";
import gsap from "gsap";

export function RectangleReveal({
  index,
  src,
}: {
  index: number;
  src: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const svg = useRef<SVGSVGElement>(null);
  const mask = id + "-" + (index % 4);
  useLayoutEffect(() => {
    const root = svg.current;
    if (!root) return;
    const tiles = root.querySelectorAll<SVGRectElement>(
      'clipPath[id="' + mask + '"] rect',
    );
    const ctx = gsap.context(() => {
      const geometry = (tile: SVGRectElement) => ({
        x: Number(tile.dataset.finalX ?? tile.getAttribute("x")),
        y: Number(tile.dataset.finalY ?? tile.getAttribute("y")),
        width: Number(tile.dataset.finalWidth ?? tile.getAttribute("width")),
        height: Number(tile.dataset.finalHeight ?? tile.getAttribute("height")),
        rx: 0,
      });
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tiles.forEach((tile) => gsap.set(tile, { attr: geometry(tile) }));
        return;
      }
      gsap.set(tiles, { scale: 0, transformOrigin: "50% 50%" });
      gsap.to(tiles, {
        scale: 1,
        attr: {
          x: (_: number, tile: SVGRectElement) => geometry(tile).x,
          y: (_: number, tile: SVGRectElement) => geometry(tile).y,
          width: (_: number, tile: SVGRectElement) => geometry(tile).width,
          height: (_: number, tile: SVGRectElement) => geometry(tile).height,
          rx: 0,
        },
        duration: 0.8,
        stagger: { amount: 0.4, from: "random" },
        ease: "expo.out",
      });
    }, root);
    return () => ctx.revert();
  }, [mask, src]);
  return (
    <svg
      ref={svg}
      aria-hidden="true"
      viewBox="0 0 500 500"
      className="block h-auto w-full"
    >
      <defs>
        <clipPath id={id + "-0"}>
          {Array.from({ length: 5 }).map((_, i) => (
            <rect
              key={i}
              className="path"
              x="0"
              y={i * 100}
              width="500"
              height="102"
            />
          ))}
        </clipPath>

        <clipPath id={id + "-1"}>
          <rect
            className="path"
            data-final-x="0"
            data-final-y="0"
            data-final-width="231"
            data-final-height="311"
            x="20"
            y="20"
            width="200"
            height="280"
            rx="12"
          />
          <rect
            className="path"
            data-final-x="0"
            data-final-y="310"
            data-final-width="231"
            data-final-height="190"
            x="20"
            y="320"
            width="200"
            height="160"
            rx="12"
          />
          <rect
            className="path"
            data-final-x="230"
            data-final-y="0"
            data-final-width="270"
            data-final-height="161"
            x="240"
            y="20"
            width="240"
            height="140"
            rx="12"
          />
          <rect
            className="path"
            data-final-x="230"
            data-final-y="160"
            data-final-width="136"
            data-final-height="191"
            x="240"
            y="180"
            width="110"
            height="160"
            rx="12"
          />
          <rect
            className="path"
            data-final-x="365"
            data-final-y="160"
            data-final-width="135"
            data-final-height="191"
            x="370"
            y="180"
            width="110"
            height="160"
            rx="12"
          />
          <rect
            className="path"
            data-final-x="230"
            data-final-y="350"
            data-final-width="270"
            data-final-height="150"
            x="240"
            y="360"
            width="240"
            height="120"
            rx="12"
          />
        </clipPath>

        <clipPath id={id + "-2"}>
          {Array.from({ length: 9 }).map((_, i) => (
            <rect
              key={i}
              className="path"
              data-final-x={(i % 3) * (500 / 3)}
              data-final-y={Math.floor(i / 3) * (500 / 3)}
              data-final-width={500 / 3 + 1}
              data-final-height={500 / 3 + 1}
              x={(i % 3) * 160 + 20}
              y={Math.floor(i / 3) * 160 + 20}
              width="140"
              height="140"
              rx="4"
            />
          ))}
        </clipPath>
        <clipPath id={id + "-3"}>
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x={(i * 500) / 6}
              y={0}
              width={500 / 6 + 1}
              height={500}
            />
          ))}
        </clipPath>
      </defs>
      <g clipPath={"url(#" + mask + ")"}>
        <image
          href={src}
          width="500"
          height="500"
          preserveAspectRatio="xMidYMid slice"
        />
      </g>
    </svg>
  );
}
