import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const experiences = [
  {
    role: 'Frontend Developer',
    company: 'Rosix Technology Pvt Ltd',
    duration: 'November 2025 – Present',
    description: 'Building and maintaining UI components for live web projects using Angular.js. Contributing to full-scale ERP web & app projects covering multiple modules including data display and UI design.',
    projects: [
      {
        title: 'JS Printers & Binders',
        tech: 'HTML | CSS | JavaScript | Animation  |  jsprintersandbinders.com',
        details: 'Designed and developed a complete business website for a printing and binding company from scratch. Built using HTML, CSS, and JavaScript with smooth UI animations for an engaging user experience. Ensured the website is fully responsive and accessible across various devices and screen sizes. Focused on clean layout, brand-consistent design, and interactive elements to represent the business professionally.',
      },
      {
        title: 'ROSIX ERP – Web & App',
        tech: 'Angular.js | TypeScript | HTML | CSS | SASS',
        details: 'Contributed to a full-scale ERP product covering multiple modules including data display, UI design, and functionality. Responsible for data rendering across all modules ensuring correct and dynamic display of information. Applied styling and design fixes using Angular.js, TypeScript, and SASS for a consistent, polished interface. Performed manual testing to identify UI bugs and layout issues; collaborated closely with the team to deliver a stable, production-ready product.',
      },
    ],
  },
];

const Experience = () => {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="experience" className="py-24 bg-[#0a0a1a] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(99,102,241,0.04),transparent_70%)]" />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.3em] uppercase mb-3">My journey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Work <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: i * 0.2 }} className="relative pl-12 mb-8">
              <div className="absolute left-2.5 top-1 w-5 h-5 rounded-full bg-indigo-600 border-4 border-[#0a0a1a] shadow-[0_0_12px_rgba(99,102,241,0.6)]" />

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-indigo-400 font-semibold">{exp.company}</p>
                  </div>
                  <span className="px-3 py-1 text-xs font-medium bg-indigo-600/20 text-indigo-300 rounded-full border border-indigo-500/20">{exp.duration}</span>
                </div>
                <p className="text-gray-400 leading-relaxed mb-5">{exp.description}</p>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Key Projects</p>
                  {exp.projects.map((proj, pi) => (
                    <div key={pi} className="rounded-xl overflow-hidden border border-white/5">
                      <button
                        onClick={() => setOpenProject(openProject === `${i}-${pi}` ? null : `${i}-${pi}`)}
                        className="w-full flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-indigo-600/10 transition-colors text-left"
                      >
                        <div>
                          <span className="text-white font-medium text-sm block">{proj.title}</span>
                          {proj.tech && (
                            <span className="text-indigo-400 text-xs mt-0.5 block">{proj.tech}</span>
                          )}
                        </div>
                        <motion.span animate={{ rotate: openProject === `${i}-${pi}` ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown className="w-4 h-4 text-indigo-400" />
                        </motion.span>
                      </button>
                      <AnimatePresence>
                        {openProject === `${i}-${pi}` && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                            <p className="px-4 py-3 text-gray-400 text-sm leading-relaxed border-t border-white/5">{proj.details}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;