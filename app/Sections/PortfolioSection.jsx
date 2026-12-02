"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Monitor, Image as ImageIcon, ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProjectDetail from "../portfolio/ProjectDetail";
import { DATA } from "../portfolio/Data";

/*
  Add these fields to each item in DATA.portfolio (Data.js):
    summary: "One sentence: what it does and for whom.",
    live:    "https://...",
    github:  "https://github.com/RimshaArfeen/...",
  Cards without live/github simply hide those buttons.
*/

const PortfolioSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [category, setCategory] = useState("Web");

  return (
    <section id="portfolio" className={`relative py-32 overflow-hidden ${selectedProject ? "z-50" : "z-10"}`}>
      <div className="container mx-auto px-6 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-[1px] w-8 bg-indigo-500" />
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em]">Selected work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
              Projects<span className="text-indigo-500">.</span>
            </h2>
          </div>

          <div role="tablist" className="flex p-1 bg-slate-900/50 border border-slate-800/50 rounded-2xl w-fit">
            {[
              { id: "Web", label: "Web projects", icon: <Monitor size={14} /> },
              { id: "Graphic", label: "Design work", icon: <ImageIcon size={14} /> },
            ].map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={category === c.id}
                onClick={() => setCategory(c.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400 ${
                  category === c.id ? "bg-indigo-600 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {c.icon}
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {category === "Web" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DATA.portfolio.map((item, index) => (
              <article key={item.id} className="group flex flex-col rounded-3xl overflow-hidden bg-slate-900/40 border border-slate-800/60 hover:border-indigo-500/40 transition-colors">
                <button
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  aria-label={`Open details for ${item.title}`}
                  className="relative h-56 w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
                >
                  <Image
                    alt={`${item.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    src={item.imgUrl}
                    priority={index < 2}
                  />
                </button>

                <div className="flex flex-col flex-1 p-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium text-indigo-300 bg-indigo-400/10 px-2 py-1 rounded">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">{item.title}</h3>
                  {item.summary && <p className="text-slate-400 text-sm leading-relaxed mb-5">{item.summary}</p>}

                  <div className="mt-auto flex flex-wrap items-center gap-3 text-sm font-semibold">
                    <button type="button" onClick={() => setSelectedProject(item)} className="flex items-center gap-1 text-white hover:text-indigo-300 transition-colors">
                      Case study <ArrowRight size={14} className="text-indigo-400" />
                    </button>
                    {item.live && (
                      <a href={item.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-300 hover:text-white">
                        <ExternalLink size={14} /> Live demo
                      </a>
                    )}
                    {item.github && (
                      <a href={item.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-slate-300 hover:text-white">
                        <FaGithub size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DATA.graphics.map((item) => (
              <figure key={item.id} className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-900">
                <Image
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover md:grayscale md:group-hover:grayscale-0 transition-all duration-700"
                  src={item.imgUrl}
                  loading="lazy"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/90 to-transparent text-white text-sm font-semibold">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {selectedProject && <ProjectDetail project={selectedProject} close={() => setSelectedProject(null)} />}
      </div>
    </section>
  );
};

export default PortfolioSection;
