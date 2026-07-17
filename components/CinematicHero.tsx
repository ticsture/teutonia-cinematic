"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const chapterStops = [0, .18, .40, .63, .86, 1];
const FRAME_COUNT = 200;
const ATLAS_COLUMNS = 2;
const ATLAS_ROWS = 2;
const FRAMES_PER_ATLAS = ATLAS_COLUMNS * ATLAS_ROWS;
const ATLAS_COUNT = Math.ceil(FRAME_COUNT / FRAMES_PER_ATLAS);
const posters = [
  "/media/edit1.png",
  "/media/edit2.png",
  "/media/edit3.png",
  "/media/edit4up.png",
  "/media/edit5up.png",
];

const chapters = [
  { n: "01", overline: "Saarbrücken · Seit 1921", title: "Mehr als ein Zeichen.", text: "Eine Haltung, getragen von Generation zu Generation." },
  { n: "02", overline: "Die Verbindung", title: "Was uns verbindet, trägt weiter.", text: "Konfessionell ungebunden. Nicht schlagend. Offen für Studenten und Absolventen aller Fachrichtungen.", sub: "Gemeinsam lernen. Wohnen. Leben.", points: ["Verantwortung übernehmen.", "Persönlichkeit entwickeln.", "Füreinander einstehen."] },
  { n: "03", overline: "Das Fundament", title: "Jede Verbindung braucht ein Fundament.", text: "Bundesbrüderlichkeit bedeutet, über Generationen hinweg füreinander einzustehen – im Studium, im Beruf und weit darüber hinaus.", points: ["Raum für Entwicklung.", "Rat in jeder Lebenslage.", "Ein Netzwerk, das bleibt."] },
  { n: "04", overline: "Das Haus", title: "Stück für Stück gewachsen.", text: "Das Teutonenhaus ist Treffpunkt, Wohnort und Mittelpunkt unseres Verbindungslebens.", sub: "Ein Haus aus Mauern. Ein Zuhause aus Vertrauen, Verantwortung und gemeinsamer Zeit." },
  { n: "05", overline: "Das Zuhause", title: "Aus einem Zeichen wird ein Zuhause.", text: "Die Verbindung ist keine Frage der Zeit. Sie ist eine Frage der Einstellung.", final: true },
];

function chapterFor(progress: number) {
  if (progress >= 1) return chapters.length - 1;
  return Math.max(0, chapterStops.findIndex((stop, index) => index < chapters.length && progress >= stop && progress < chapterStops[index + 1]));
}

function progressToSequenceProgress(progress: number) {
  const chapter = chapterFor(progress);
  const scrollStart = chapterStops[chapter];
  const scrollEnd = chapterStops[chapter + 1];
  const local = Math.min(1, Math.max(0, (progress - scrollStart) / (scrollEnd - scrollStart)));
  return Math.min(1, (chapter + local) / chapters.length);
}

export function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const targetProgress = useRef(0);
  const renderedProgress = useRef(0);
  const activeRef = useRef(0);
  const inViewRef = useRef(true);
  const desiredPositionRef = useRef(0);
  const renderSequenceRef = useRef<((position: number) => void) | null>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const [sequenceEnabled, setSequenceEnabled] = useState(true);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") setSequenceEnabled(false);
  }, []);

  useEffect(() => {
    if (reduced || !sequenceEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const frameWidth = mobile ? 720 : 1280;
    const frameHeight = mobile ? 405 : 720;
    const variant = mobile ? "mobile" : "desktop";
    canvas.width = frameWidth;
    canvas.height = frameHeight;

    const context = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!context) return;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    const decoded = new Map<number, HTMLImageElement>();
    const decoding = new Map<number, Promise<HTMLImageElement | null>>();
    const blobs = new Map<number, Blob>();
    const fetching = new Map<number, Promise<Blob | null>>();
    const aborter = new AbortController();
    let disposed = false;
    let lastPosition = -1;
    let warmTimer = 0;

    const atlasUrl = (index: number) => `/cinematic-sequence/${variant}/atlas-${String(index + 1).padStart(3, "0")}.webp`;

    const fetchAtlas = (index: number) => {
      if (index < 0 || index >= ATLAS_COUNT) return Promise.resolve(null);
      const cached = blobs.get(index);
      if (cached) return Promise.resolve(cached);
      const pending = fetching.get(index);
      if (pending) return pending;

      const request = fetch(atlasUrl(index), { cache: "force-cache", signal: aborter.signal })
        .then(response => {
          if (!response.ok) throw new Error(`Atlas ${index + 1} could not be loaded`);
          return response.blob();
        })
        .then(blob => {
          if (!disposed) blobs.set(index, blob);
          return blob;
        })
        .catch(() => null)
        .finally(() => fetching.delete(index));
      fetching.set(index, request);
      return request;
    };

    const trimDecoded = (center: number) => {
      if (decoded.size <= 5) return;
      for (const index of decoded.keys()) {
        if (Math.abs(index - center) > 2) decoded.delete(index);
      }
    };

    const drawTile = (image: HTMLImageElement, frameIndex: number, opacity: number) => {
      const local = frameIndex % FRAMES_PER_ATLAS;
      const sourceWidth = image.naturalWidth / ATLAS_COLUMNS;
      const sourceHeight = image.naturalHeight / ATLAS_ROWS;
      const sourceX = (local % ATLAS_COLUMNS) * sourceWidth;
      const sourceY = Math.floor(local / ATLAS_COLUMNS) * sourceHeight;
      context.globalAlpha = opacity;
      context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, frameWidth, frameHeight);
    };

    const loadDecoded = (index: number): Promise<HTMLImageElement | null> => {
      if (index < 0 || index >= ATLAS_COUNT) return Promise.resolve(null);
      const cached = decoded.get(index);
      if (cached) return Promise.resolve(cached);
      const pending = decoding.get(index);
      if (pending) return pending;

      const request = (async () => {
        const blob = await fetchAtlas(index);
        if (!blob || disposed) return null;
        const objectUrl = URL.createObjectURL(blob);
        const image = new Image();
        image.decoding = "async";
        try {
          await new Promise<void>((resolve, reject) => {
            image.onload = () => resolve();
            image.onerror = () => reject(new Error("Image decode failed"));
            image.src = objectUrl;
          });
          try { await image.decode(); } catch { /* A loaded image remains drawable. */ }
          if (disposed) return null;
          decoded.set(index, image);
          return image;
        } catch {
          return null;
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      })().finally(() => decoding.delete(index));

      decoding.set(index, request);
      request.then(() => {
        if (!disposed) renderPosition(desiredPositionRef.current, true);
      });
      return request;
    };

    const renderPosition = (position: number, force = false) => {
      desiredPositionRef.current = Math.min(FRAME_COUNT - 1, Math.max(0, position));
      if (!force && Math.abs(desiredPositionRef.current - lastPosition) < .012) return;

      const lowerFrame = Math.floor(desiredPositionRef.current);
      const upperFrame = Math.min(FRAME_COUNT - 1, lowerFrame + 1);
      const blend = desiredPositionRef.current - lowerFrame;
      const lowerAtlas = Math.floor(lowerFrame / FRAMES_PER_ATLAS);
      const upperAtlas = Math.floor(upperFrame / FRAMES_PER_ATLAS);
      const lowerImage = decoded.get(lowerAtlas);
      const upperImage = decoded.get(upperAtlas);

      if (!lowerImage && !upperImage) {
        void loadDecoded(lowerAtlas);
        if (upperAtlas !== lowerAtlas) void loadDecoded(upperAtlas);
        return;
      }

      context.globalAlpha = 1;
      context.fillStyle = "#070908";
      context.fillRect(0, 0, frameWidth, frameHeight);
      if (lowerImage) drawTile(lowerImage, lowerFrame, 1);
      else if (upperImage) drawTile(upperImage, upperFrame, 1);
      if (upperImage && upperFrame !== lowerFrame && blend > .015) drawTile(upperImage, upperFrame, blend);
      context.globalAlpha = 1;
      lastPosition = desiredPositionRef.current;
      setCanvasReady(true);

      for (let offset = -2; offset <= 2; offset += 1) void loadDecoded(lowerAtlas + offset);
      trimDecoded(lowerAtlas);
    };

    renderSequenceRef.current = position => renderPosition(position);
    renderPosition(progressToSequenceProgress(renderedProgress.current) * (FRAME_COUNT - 1), true);

    // Store every compressed atlas in a small background blob cache. Decoding remains limited to five atlases.
    const warmCompressedCache = async (parity: number) => {
      for (let index = parity; index < ATLAS_COUNT && !disposed; index += 2) await fetchAtlas(index);
    };
    warmTimer = window.setTimeout(() => {
      void warmCompressedCache(0);
      void warmCompressedCache(1);
    }, 700);

    return () => {
      disposed = true;
      window.clearTimeout(warmTimer);
      aborter.abort();
      renderSequenceRef.current = null;
      decoded.clear();
      blobs.clear();
    };
  }, [reduced, sequenceEnabled]);

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const distance = Math.max(1, el.offsetHeight - window.innerHeight);
      targetProgress.current = Math.min(1, Math.max(0, -rect.top / distance));
    };

    measure();
    renderedProgress.current = targetProgress.current;
    const initialChapter = chapterFor(renderedProgress.current);
    activeRef.current = initialChapter;
    setActive(initialChapter);

    const observer = new IntersectionObserver(([entry]) => { inViewRef.current = entry.isIntersecting; }, { threshold: .01 });
    observer.observe(el);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    let previous = performance.now();

    const animate = (now: number) => {
      const delta = Math.min(.05, (now - previous) / 1000);
      previous = now;
      const ease = 1 - Math.exp(-delta * 14);
      renderedProgress.current += (targetProgress.current - renderedProgress.current) * ease;

      if (Math.abs(targetProgress.current - renderedProgress.current) < .00015) renderedProgress.current = targetProgress.current;
      if (railRef.current) railRef.current.style.transform = `scaleY(${renderedProgress.current})`;

      const chapter = chapterFor(renderedProgress.current);
      if (chapter !== activeRef.current) {
        activeRef.current = chapter;
        setActive(chapter);
      }

      if (sequenceEnabled && inViewRef.current) {
        renderSequenceRef.current?.(progressToSequenceProgress(renderedProgress.current) * (FRAME_COUNT - 1));
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [reduced, sequenceEnabled]);

  const skip = () => document.querySelector("#teutonia")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const staticPoster = reduced ? "/cinematic-sequence/poster-final.webp" : sequenceEnabled ? "/cinematic-sequence/poster-first.webp" : posters[active];
  const visibleChapter = reduced ? chapters.length - 1 : active;

  return (
    <section id="cinematic" ref={root} className={`cinematic ${reduced ? "cinematic--reduced" : ""}`} aria-label="Aus einem Zeichen wird ein Zuhause">
      <div className="cinematic__stage">
        <div className="cinematic__media" aria-hidden="true">
          <img className="cinematic__fallback" src={staticPoster} alt="" />
          {!reduced && sequenceEnabled && <canvas ref={canvasRef} className={canvasReady ? "is-active" : ""} />}
          <div className="cinematic__shade" />
        </div>
        <button className="skip" onClick={skip}>Intro überspringen <span aria-hidden="true">↓</span></button>
        <div className="chapter-rail" aria-hidden="true"><span ref={railRef} /></div>
        <div className="chapters" aria-live="polite">
          {chapters.map((chapter, index) => (
            <motion.article key={chapter.n} className={`chapter ${index === visibleChapter ? "is-active" : ""}`} aria-hidden={index !== visibleChapter}>
              <p className="eyebrow"><span>{chapter.n}</span>{chapter.overline}</p>
              <h1>{chapter.title}</h1>
              <p className="chapter__text">{chapter.text}</p>
              {chapter.sub && <p className="chapter__sub">{chapter.sub}</p>}
              {chapter.points && <ul>{chapter.points.map(point => <li key={point}>{point}</li>)}</ul>}
              {chapter.final && <div className="hero-actions"><a className="button button--gold" href="#mitglied">Teutone werden <span>↗</span></a><a className="text-link" href="#haus">Das Haus entdecken <span>↓</span></a></div>}
              {chapter.final && <small>TwV Teutonia zu Saarbrücken im BDIC</small>}
            </motion.article>
          ))}
        </div>
        <div className="scroll-cue" aria-hidden="true"><span>Weiter</span><i /></div>
      </div>
    </section>
  );
}
