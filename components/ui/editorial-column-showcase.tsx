"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowDownRight, Asterisk, X } from "lucide-react";
import { AmbivioMark } from "@/components/brand/ambivio-mark";
import "./editorial-column-showcase.css";

export interface ShowcaseSection {
  id: string;
  labelTop: string;
  labelBottom: string;
  description: string;
  backgroundImage: string;
  thumbnailImage: string;
  objectPosition?: string;
}

const sections: ShowcaseSection[] = [
  {
    id: "enfoque",
    labelTop: "Nuestro",
    labelBottom: "enfoque",
    description:
      "Partimos de una foto de la estancia vacía. La distribución, las ventanas y la luz de la habitación guían la elección de muebles y materiales.",
    backgroundImage: "/images/editorial/0.jpg",
    thumbnailImage: "/images/editorial/4.jpg",
  },
  {
    id: "tecnologia",
    labelTop: "Nuestra",
    labelBottom: "tecnología",
    description:
      "Elige el tipo de estancia y el estilo que quieres explorar. Ambivio reúne la foto original y las propuestas de amueblamiento virtual para que puedas comparar cada detalle.",
    backgroundImage: "/images/editorial/1.jpg",
    thumbnailImage: "/images/editorial/5.jpg",
    objectPosition: "center 55%",
  },
  {
    id: "historia",
    labelTop: "Nuestra",
    labelBottom: "historia",
    description:
      "Ambivio nace de una pregunta habitual en las visitas inmobiliarias. ¿Cómo quedaría mi casa aquí? Ayudamos a las agencias a mostrar distintas formas de habitar un mismo espacio.",
    backgroundImage: "/images/editorial/2.jpg",
    thumbnailImage: "/images/editorial/6.jpg",
  },
  {
    id: "diseno",
    labelTop: "Criterio de",
    labelBottom: "diseño",
    description:
      "Una butaca puede convertir un rincón en una zona de lectura. Prueba estilos, revisa las proporciones y elige la versión que mejor explique el uso de cada estancia.",
    backgroundImage: "/images/editorial/3.jpg",
    thumbnailImage: "/images/editorial/7.jpg",
    objectPosition: "center 45%",
  },
];

export function EditorialColumnShowcase() {
  const [active, setActive] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButton = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const open = active !== null;
  const item = active === null ? null : sections[active];
  const next = ((active ?? -1) + 1) % sections.length;
  function preview(i: number | null) {
    if (open || i === hover) return;
    setLeaving(hover);
    setHover(i);
  }
  function select(i: number) {
    setActive(i);
    setHover(null);
    setLeaving(null);
    if (!open)
      requestAnimationFrame(() =>
        closeButton.current?.focus({ preventScroll: true }),
      );
  }
  function close() {
    if (active === null) return;
    const index = active;
    setActive(null);
    requestAnimationFrame(() =>
      buttons.current[index]?.focus({ preventScroll: true }),
    );
  }
  return (
    <section
      id="inspiracion"
      aria-labelledby="editorial-title"
      className="editorial"
      data-open={open}
      onKeyDown={(e) => {
        if (!open) return;
        if (e.key === "Escape") close();
        else if (e.key === "ArrowRight") select(next);
        else if (e.key === "ArrowLeft")
          select((active! + sections.length - 1) % sections.length);
        else return;
        e.preventDefault();
      }}
      onPointerLeave={() => {
        preview(null);
        if (cursor.current) cursor.current.hidden = true;
      }}
      onPointerMove={(e) => {
        const el = cursor.current;
        if (!el || reduce || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        el.hidden = false;
        el.style.transform =
          "translate3d(" +
          (e.clientX - rect.left) +
          "px," +
          (e.clientY - rect.top) +
          "px,0) translate(-50%, -50%)";
      }}
    >
      {sections.map((s, i) => (
        <div
          key={s.id}
          aria-hidden="true"
          className="ed-photo"
          data-state={
            active === i
              ? "full"
              : hover === i
                ? "preview"
                : leaving === i
                  ? "leaving"
                  : "idle"
          }
        >
          <Image
            fill
            sizes="100vw"
            src={s.backgroundImage}
            alt=""
            style={{ objectPosition: s.objectPosition }}
          />
        </div>
      ))}
      <div className="ed-chrome">
        <div className="ed-brand">
          <AmbivioMark />
        </div>
        <p className="ed-tag">
          Interiorismo virtual
          <br />
          para inmobiliarias
        </p>
        <div className="ed-heading">
          <h2 id="editorial-title">
            Del espacio
            <br />a la propuesta.
          </h2>
          <button
            type="button"
            className="ed-explore"
            onClick={() => select(next)}
          >
            {open ? "Siguiente capítulo" : "Explorar Ambivio"}
            <ArrowDownRight size={16} aria-hidden />
          </button>
        </div>
      </div>
      <div
        className="ed-columns"
        hidden={open}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) preview(null);
        }}
      >
        {sections.map((s, i) => (
          <button
            type="button"
            key={s.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") preview(i);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) preview(i);
            }}
            onClick={() => select(i)}
          >
            <span>
              {s.labelTop}
              <br />
              {s.labelBottom}
            </span>
          </button>
        ))}
      </div>
      {item && (
        <>
          <button
            type="button"
            aria-label="Volver a las columnas"
            className="ed-back"
            tabIndex={-1}
            onClick={close}
          />
          <button
            type="button"
            ref={closeButton}
            className="ed-close"
            aria-label="Cerrar capítulo"
            onClick={close}
          >
            <X size={22} strokeWidth={1.5} />
          </button>
          <div className="ed-caption" aria-live="polite">
            <h3 key={item.id}>
              {item.labelTop}
              <br />
              {item.labelBottom}
            </h3>
            <p key={item.id + "-copy"}>{item.description}</p>
          </div>
          <button
            type="button"
            className="ed-preview"
            aria-label={"Siguiente capítulo: " + sections[next].labelBottom}
            onClick={() => select(next)}
          >
            <Image
              key={item.thumbnailImage}
              src={item.thumbnailImage}
              alt=""
              fill
              sizes="(max-width: 700px) 100px, 17vw"
            />
            <span>
              <ArrowDownRight aria-hidden />
            </span>
          </button>
          <button
            type="button"
            className="ed-next"
            onClick={() => select(next)}
          >
            Siguiente <ArrowDownRight size={16} aria-hidden />
          </button>
        </>
      )}
      <span ref={cursor} hidden aria-hidden="true" className="ed-pointer">
        <Asterisk strokeWidth={3} />
      </span>
    </section>
  );
}
export default EditorialColumnShowcase;
