"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const chapterStops = [0, .18, .40, .63, .86, 1];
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

function progressToVideoTime(progress: number, duration: number) {
  const chapter = chapterFor(progress);
  const scrollStart = chapterStops[chapter];
  const scrollEnd = chapterStops[chapter + 1];
  const local = Math.min(1, Math.max(0, (progress - scrollStart) / (scrollEnd - scrollStart)));
  const clipDuration = duration / chapters.length;
  return Math.min(duration - .035, chapter * clipDuration + local * clipDuration);
}

export function CinematicHero() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const targetProgress = useRef(0);
  const renderedProgress = useRef(0);
  const activeRef = useRef(0);
  const inViewRef = useRef(true);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(true);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") setVideoEnabled(false);
  }, []);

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
      const ease = 1 - Math.exp(-delta * 11.5);
      renderedProgress.current += (targetProgress.current - renderedProgress.current) * ease;

      if (Math.abs(targetProgress.current - renderedProgress.current) < .00015) renderedProgress.current = targetProgress.current;
      if (railRef.current) railRef.current.style.transform = `scaleY(${renderedProgress.current})`;

      const chapter = chapterFor(renderedProgress.current);
      if (chapter !== activeRef.current) {
        activeRef.current = chapter;
        setActive(chapter);
      }

      const video = videoRef.current;
      if (videoEnabled && ready && inViewRef.current && video && Number.isFinite(video.duration) && !video.seeking) {
        const desiredTime = progressToVideoTime(renderedProgress.current, video.duration);
        if (Math.abs(video.currentTime - desiredTime) > .022) {
          try { video.currentTime = desiredTime; } catch { /* Poster remains visible while the decoder catches up. */ }
        }
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [ready, reduced, videoEnabled]);

  const handleReady = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration)) {
      video.currentTime = progressToVideoTime(renderedProgress.current, video.duration);
      setReady(true);
    }
  };

  const skip = () => document.querySelector("#teutonia")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  const staticPoster = reduced ? posters[4] : posters[active];

  return (
    <section id="cinematic" ref={root} className={`cinematic ${reduced ? "cinematic--reduced" : ""}`} aria-label="Aus einem Zeichen wird ein Zuhause">
      <div className="cinematic__stage">
        <div className="cinematic__media" aria-hidden="true">
          <img className="cinematic__fallback" src={staticPoster} alt="" />
          {!reduced && videoEnabled && (
            <video ref={videoRef} className={ready ? "is-active" : ""} muted playsInline preload="auto" poster="/media/edit1.png" onLoadedMetadata={handleReady} onLoadedData={handleReady}>
              <source media="(max-width: 760px)" src="/media/cinematic-mobile.webm" type="video/webm" />
              <source media="(max-width: 760px)" src="/media/cinematic-mobile.mp4" type="video/mp4" />
              <source src="/media/cinematic-master.webm" type="video/webm" />
              <source src="/media/cinematic-master.mp4" type="video/mp4" />
            </video>
          )}
          <div className="cinematic__shade" />
        </div>
        <button className="skip" onClick={skip}>Intro überspringen <span aria-hidden="true">↓</span></button>
        <div className="chapter-rail" aria-hidden="true"><span ref={railRef} /></div>
        <div className="chapters" aria-live="polite">
          {chapters.map((chapter, index) => (
            <motion.article key={chapter.n} className={`chapter ${index === active || reduced && index === 4 ? "is-active" : ""}`} aria-hidden={!(index === active || reduced && index === 4)}>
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
