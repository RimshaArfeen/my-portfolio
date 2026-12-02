import React from "react";
import Link from "next/link";
import { Palette, Laptop, Database, Cpu, BookOpen, Mail } from "lucide-react";

// Only list what you can answer questions about in an interview.
const skills = [
  { category: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap"], icon: <Laptop className="text-blue-400" /> },
  { category: "Backend", items: ["Node.js", "Express.js", "MongoDB", "Prisma ORM", "REST APIs"], icon: <Database className="text-green-400" /> },
  { category: "Tools", items: ["Git / GitHub", "Postman", "Vercel"], icon: <Cpu className="text-orange-400" /> },
  { category: "Design (bonus)", items: ["Figma / UI basics", "Adobe Illustrator", "Canva"], icon: <Palette className="text-purple-400" /> },
];

const learning = ["TypeScript", "PostgreSQL / SQL", "Testing (Jest / Vitest)", "Authentication (NextAuth)"];

const SkillsSection = () => (
  <section id="skills" className="relative py-32 z-10 overflow-hidden">
    <div className="container mx-auto px-6 lg:px-24">
      <div className="mb-20 space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-[1px] w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em]">Skills</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Tech stack<span className="text-indigo-500">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((s) => (
            <div key={s.category} className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800/50 hover:border-indigo-500/50 transition-colors">
              <div className="mb-4 flex items-center gap-3">
                <span className="p-2 rounded-lg bg-slate-800/50">{s.icon}</span>
                <h3 className="text-xl font-bold text-white tracking-tight">{s.category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item} className="px-3 py-1 text-xs font-medium bg-slate-800/30 text-slate-300 rounded-full border border-slate-700/50">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-2xl border border-dashed border-indigo-500/40 bg-indigo-500/5">
            <div className="flex items-center gap-2 mb-4 text-indigo-300 font-bold">
              <BookOpen size={18} /> Currently learning
            </div>
            <ul className="flex flex-wrap gap-2">
              {learning.map((l) => (
                <li key={l} className="px-3 py-1 text-xs font-medium text-indigo-200 rounded-full border border-indigo-500/30">{l}</li>
              ))}
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
            <h4 className="text-xl font-black mb-2">Hiring for a junior full stack role?</h4>
            <p className="text-indigo-100 text-sm mb-6 font-light">I'm available now and happy to do a short technical task or call.</p>
            <Link href="/contact" className="w-fit flex items-center gap-2 bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:gap-4 shadow-xl">
              Contact me <Mail size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SkillsSection;
