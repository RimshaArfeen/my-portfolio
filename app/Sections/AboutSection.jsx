"use client";
import React, { useState } from "react";
import { MapPin, GraduationCap, Code2, Briefcase, Terminal, Layers } from "lucide-react";

// ---- EDIT THESE ----
const FACTS = [
  { icon: Code2, label: "Role", value: "Full Stack Developer" },
  { icon: GraduationCap, label: "Education", value: "BS Computer Science, [University], [Year]" },
  { icon: MapPin, label: "Based in", value: "Karachi, Pakistan" },
  { icon: Briefcase, label: "Looking for", value: "Junior full stack roles (remote / onsite / hybrid)" },
];

const AboutSection = () => {
  const [tab, setTab] = useState("Development");

  return (
    <section id="about" className="relative py-32 z-10 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-[1px] w-8 bg-indigo-500" />
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em]">About</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                About me<span className="text-indigo-500">.</span>
              </h2>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FACTS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/50 hover:border-indigo-500/50 transition-colors">
                  <div className="mb-4 p-2 w-fit rounded-lg bg-slate-800/50">
                    <Icon className="text-indigo-400" size={20} />
                  </div>
                  <dt className="text-xs font-semibold text-slate-500 mb-1">{label}</dt>
                  <dd className="text-slate-200 font-semibold text-sm leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <div role="tablist" className="flex p-1 bg-slate-900/80 border border-slate-800 rounded-xl w-fit">
                {[
                  { id: "Development", icon: Terminal, label: "Development" },
                  { id: "Design", icon: Layers, label: "Design (bonus skill)" },
                ].map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={tab === id}
                    onClick={() => setTab(id)}
                    className={`flex items-center gap-2 px-5 sm:px-8 py-3 rounded-lg text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                      tab === id ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-h-[220px] text-lg leading-relaxed text-slate-300 font-light max-w-[65ch]">
              {tab === "Development" ? (
                <div className="space-y-6">
                  <p>
                    I'm a full stack developer who enjoys taking a feature from database to interface. I work mostly with{" "}
                    <span className="text-indigo-300 font-medium">Next.js, React, Node.js, Express, MongoDB and Prisma</span>, and I've built dashboards, an e-commerce store and a scholarship management system.
                  </p>
                  <p>
                    Right now I'm strengthening <span className="text-white">TypeScript, SQL (PostgreSQL) and testing</span>, and I'm looking for a junior role where I can learn from a team and contribute from week one.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <p>
                    I also design in <span className="text-purple-300 font-medium">Adobe Illustrator and Canva</span>: logos, social media graphics and layouts. It helps me build interfaces that look consistent and are easy to use.
                  </p>
                  <p>You can see samples in the Visual Art tab on the Projects page.</p>
                </div>
              )}
            </div>

            <a href="/resume.pdf" download className="inline-flex items-center gap-3 text-white font-semibold text-sm group">
              <span className="w-10 h-[1px] bg-slate-600 transition-all duration-500 group-hover:w-16 group-hover:bg-indigo-500" />
              Download resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
