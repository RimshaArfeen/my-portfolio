"use client";
import React from "react";
import { Calendar, MapPin } from "lucide-react";

/*
  IMPORTANT: Replace every [bracket] with a real, true detail.
  Format that works: Action verb + what you built + tech + result/size.
  Example: "Built a project dashboard (Next.js, Prisma) with role-based access and 6 modules."
  Only claim what you can explain in an interview.
*/
const experiences = [
  {
    company: "Meetech Labs",
    division: "Full Stack Development",
    title: "Full Stack Developer",
    type: "Jan 2025 – Feb 2026",
    location: "Remote / Hybrid",
    responsibilities: [
      "Built [module/feature] of a SaaS project-management dashboard using Next.js, Prisma ORM and MongoDB.",
      "Developed [number] REST API routes with authentication and validation for [what they did].",
      "Integrated WhatsApp automation and a payment gateway ([name]) so that [what users could now do].",
      "Improved the UI of [page/flow] by [specific change], making it [faster / simpler / mobile-friendly].",
    ],
    skills: ["Next.js", "Prisma ORM", "MongoDB", "REST APIs", "Payment integration"],
  },
  {
    company: "National Center of Artificial Intelligence",
    division: "Smart City Lab",
    title: "Web Developer Intern",
    type: "Jul 2024 – Oct 2024",
    location: "Smart City Lab, NCAI",
    responsibilities: [
      "Built responsive pages with React and Tailwind CSS for [project name/purpose].",
      "Connected the frontend to backend APIs built by teammates, handling loading and error states.",
      "Worked in a team using Git; [one concrete thing, e.g. fixed X bugs / improved load time of Y].",
    ],
    skills: ["React", "Tailwind CSS", "API integration", "Git"],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="relative py-32 z-10 overflow-hidden">
    <div className="container mx-auto px-6 lg:px-24 relative z-10">
      <div className="mb-20 space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-[1px] w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em]">Career path</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Experience<span className="text-indigo-500">.</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-slate-800 to-transparent md:-translate-x-px" />
        <div className="space-y-20">
          {experiences.map((exp, index) => (
            <div key={exp.company} className="relative group">
              <div className="absolute left-[-4px] md:left-1/2 top-0 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.8)] md:-translate-x-1" />
              <div className={`flex flex-col md:flex-row gap-8 md:gap-20 ${index % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                <div className={`md:w-1/2 pl-8 md:pl-0 flex flex-col ${index % 2 === 0 ? "md:items-end md:text-right" : "md:items-start md:text-left"}`}>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold mb-4 w-fit">
                    <Calendar size={12} />
                    {exp.type}
                  </div>
                  <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight mb-2 group-hover:text-indigo-400 transition-colors">{exp.company}</h3>
                  <p className="text-slate-400 font-medium text-lg mb-2">{exp.division}</p>
                  <div className={`flex items-center gap-2 text-slate-500 text-sm ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <MapPin size={14} />
                    {exp.location}
                  </div>
                </div>

                <div className="md:w-1/2 pl-8 md:pl-0">
                  <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800/50 hover:border-indigo-500/30 transition-colors backdrop-blur-md relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600/50" />
                    <h4 className="text-xl font-bold text-white mb-6">{exp.title}</h4>
                    <ul className="space-y-4 mb-8">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3 text-slate-300 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/60 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((s) => (
                        <span key={s} className="px-3 py-1 rounded-lg bg-indigo-500/5 border border-indigo-500/20 text-indigo-300 text-xs font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
