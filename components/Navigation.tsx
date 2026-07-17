"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["Teutonia", "#teutonia"], ["Haus", "#haus"], ["Geschichte", "#geschichte"],
  ["Gemeinschaft", "#gemeinschaft"], ["Teutone werden", "#mitglied"], ["Kontakt", "#kontakt"],
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <>
      <header className={`site-nav ${scrolled || open ? "site-nav--solid" : ""}`}>
        <a href="#cinematic" className="brand" aria-label="TwV Teutonia – Startseite">
          <span className="brand__crest"><Image src="/media/image1219.jpeg" alt="Wappen der TwV Teutonia" fill sizes="48px" /></span>
          <span><strong>TwV Teutonia</strong><small>Saarbrücken · Seit 1921</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Hauptnavigation">
          {links.slice(0, 4).map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a className="nav-cta" href="#mitglied">Teutone werden <span aria-hidden="true">↗</span></a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Menü schließen" : "Menü öffnen"}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu__line" />
            <nav aria-label="Mobile Navigation">
              {links.map(([label, href], index) => (
                <motion.a key={href} href={href} onClick={() => setOpen(false)} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: index * .045 }}>
                  <span>0{index + 1}</span>{label}
                </motion.a>
              ))}
            </nav>
            <p>Blücherstraße 20 · 66119 Saarbrücken</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
