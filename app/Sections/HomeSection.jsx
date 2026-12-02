"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Briefcase, ChevronRight, Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// ---- EDIT THESE ----
const EMAIL = "your-email@example.com";
const ROLE = "Full Stack Developer";
const LOOKING_FOR = "Open to junior / associate full stack roles";
const TYPED = ["Next.js apps", "REST APIs with Node & Prisma", "clean, responsive UIs"];

const useTypewriter = (words, speed = 90, pause = 1800) => {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    if (sub === words[index].length && !reverse) {
      const t = setTimeout(() => setReverse(true), pause);
      return () => clearTimeout(t);
    }
    if (sub === 0 && reverse) {
      setReverse(false);
      setIndex((p) => (p + 1) % words.length);
      return;
    }
    const t = setTimeout(() => setSub((p) => p + (reverse ? -1 : 1)), reverse ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [sub, index, reverse, words, speed, pause, reduced]);

  return reduced ? words[0] : words[index].substring(0, sub);
};

const SocialIcon = ({ href, icon, label }) => (
  <a
    href={href}
    target={href.startsWith("mailto") ? undefined : "_blank"}
    rel="noopener noreferrer"
    aria-label={label}
    className="text-slate-500 hover:text-indigo-400 hover:-translate-y-1 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 rounded"
  >
    {icon}
  </a>
);

const HomeSection = () => {
  const typed = useTypewriter(TYPED);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => setIsVisible(true), []);

  const socials = (size) => (
    <>
      <SocialIcon href="https://github.com/RimshaArfeen" icon={<FaGithub size={size} />} label="GitHub" />
      <SocialIcon href="https://www.linkedin.com/in/rimsha-arfeen-b25709305" icon={<FaLinkedin size={size} />} label="LinkedIn" />
      <SocialIcon href={`mailto:${EMAIL}`} icon={<Mail size={size} />} label="Email" />
    </>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="relative z-10 container mx-auto min-h-screen flex flex-col justify-center px-6 lg:px-24 py-24">
        <div className={`transition-all duration-1000 transform ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {LOOKING_FOR}
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-4 tracking-tighter">
            Rimsha <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Arfeen</span>
            <span className="text-indigo-500">.</span>
          </h1>

          {/* Static role (recruiters read this) */}
          <p className="text-3xl md:text-5xl font-semibold text-slate-200 mb-3">{ROLE}</p>

          {/* Typed line has fixed height so layout never jumps */}
          <p className="text-xl md:text-3xl font-light text-slate-400 mb-8 min-h-[2.5rem]" aria-live="off">
            I build <span className="text-indigo-400 font-medium border-r-2 border-indigo-400 pr-1">{typed}</span>
          </p>

          <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light">
            CS student from Karachi with hands-on experience in <span className="text-slate-200">Next.js, Node.js, MongoDB and Prisma</span>.
            I ship complete features: database, API, and a clean interface.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/portfolio" className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(79,70,229,0.4)]">
              <Briefcase size={20} />
              <span>See my projects</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="/resume.pdf" download className="flex items-center gap-2 border border-slate-700 hover:border-slate-400 bg-slate-900/40 backdrop-blur-md px-8 py-4 rounded-xl font-bold transition-all hover:bg-slate-800">
              <FileText size={20} className="text-indigo-400" />
              <span>Download resume</span>
            </a>
            <Link href="/contact" className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-slate-300 hover:text-white transition-colors underline-offset-4 hover:underline">
              Contact me
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop social bar (only real links) */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-20 hidden md:block">
        <div className="flex flex-col items-center gap-6">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-indigo-500 to-transparent" />
          {socials(22)}
          <div className="w-[1px] h-16 bg-gradient-to-t from-transparent via-indigo-500 to-transparent" />
        </div>
      </div>

      {/* Mobile social bar */}
      <div className="fixed bottom-6 left-0 right-0 z-20 block md:hidden">
        <div className="flex items-center justify-center gap-8 bg-slate-900/60 backdrop-blur-md py-3 rounded-full mx-6">
          {socials(20)}
        </div>
      </div>
    </div>
  );
};

export default HomeSection;
