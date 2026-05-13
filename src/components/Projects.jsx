import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import CofeeShop from "../assets/coffee-shop.png";
import BookStore from "../assets/book-store.png";
import eLearning from "../assets/Code-learn.png";
import ClothShop from "../assets/cloths-shop.png";
import FoodEat from "../assets/food-eat.png";

const projects = [
  { name: "Coffee Shop", description: "A modern coffee shop app built with React.js and Tailwind CSS featuring product listings and cart.", link: "https://cofee-shope-savan.netlify.app/", image: CofeeShop, tags: ["React", "Tailwind"] },
  { name: "Book Store", description: "A responsive Book Store app with browsing, filtering, and cart functionality.", link: "https://book-store-by-savan.netlify.app/", image: BookStore, tags: ["React", "Tailwind"] },
  { name: "E-Learning", description: "An e-learning platform with interactive courses, built with React.js.", link: "https://e-learning-savan.netlify.app/", image: eLearning, tags: ["React", "JavaScript"] },
  { name: "Clothes Shop", description: "An online clothing store with Redux state management for cart operations.", link: "https://cloths-shoping-by-savan.netlify.app/", image: ClothShop, tags: ["React", "Redux"] },
  { name: "Foodie Eat", description: "A restaurant landing page with smooth UI, menu, and food ordering experience.", link: "https://veg-restourant-savan.netlify.app/", image: FoodEat, tags: ["React", "Tailwind"] },
];

const VISIBLE = 3; // desktop ma 3 cards

const ProjectCard = ({ project }) => (
  <div className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(99,102,241,0.2)] flex flex-col">
    <div className="relative overflow-hidden h-44 flex-shrink-0">
      <img src={project.image} alt={project.name} className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d2b] via-[#0d0d2b]/40 to-transparent opacity-50 group-hover:opacity-75 transition-opacity" />
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <a href={project.link} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-500 transition-colors">
          <ExternalLink className="w-4 h-4" /> View Live
        </a>
      </div>
    </div>
    <div className="p-4 flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag, i) => (
          <span key={i} className="px-2 py-0.5 text-xs font-medium bg-indigo-600/20 text-indigo-300 rounded-full border border-indigo-500/20">{tag}</span>
        ))}
      </div>
      <h3 className="text-base font-bold text-white">{project.name}</h3>
      <p className="text-gray-400 text-xs leading-relaxed">{project.description}</p>
    </div>
  </div>
);

const Projects = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  // Mobile: 1 card, Desktop: 3 cards
  const go = (dir, visibleCount) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir * visibleCount + projects.length) % projects.length);
  };

  const getVisible = (startIndex, count) =>
    Array.from({ length: count }, (_, i) => projects[(startIndex + i) % projects.length]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  const totalDots = projects.length;

  return (
    <section id="projects" className="py-24 bg-[#0d0d2b] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.3em] uppercase mb-3">What I've built</p>
          <h2 className="text-2xl md:text-5xl font-black text-white">
            My <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Practice Projects</span>
          </h2>
        </motion.div>

        {/* Mobile Carousel: 1 card */}
        <div className="block lg:hidden">
          <div className="flex items-center gap-2">
            <button onClick={() => go(-1, 1)} className="flex-shrink-0 p-2 rounded-full bg-white/10 hover:bg-indigo-600 text-white transition-colors border border-white/10">
              <ChevronLeft className="w-3 h-3" />
            </button>
            <div className="overflow-hidden w-full rounded-2xl">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.35, ease: "easeInOut" }}>
                  <ProjectCard project={projects[current]} />
                </motion.div>
              </AnimatePresence>
            </div>
            <button onClick={() => go(1, 1)} className="flex-shrink-0 p-2 rounded-full bg-white/10 hover:bg-indigo-600 text-white transition-colors border border-white/10">
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex justify-center gap-2 mt-5">
            {Array.from({ length: totalDots }).map((_, i) => (
              <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-indigo-500 w-6" : "bg-white/20 w-2.5"}`} />
            ))}
          </div>
        </div>

        {/* Desktop Carousel: 3 cards */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-4">
            <button onClick={() => go(-1, 1)} className="flex-shrink-0 p-3 rounded-full bg-white/10 hover:bg-indigo-600 text-white transition-colors border border-white/10">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="overflow-hidden w-full">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div key={current} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="grid grid-cols-3 gap-5">
                  {getVisible(current, VISIBLE).map((project, i) => (
                    <ProjectCard key={i} project={project} />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
            <button onClick={() => go(1, 1)} className="flex-shrink-0 p-3 rounded-full bg-white/10 hover:bg-indigo-600 text-white transition-colors border border-white/10">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex justify-center gap-2 mt-5">
            {Array.from({ length: totalDots }).map((_, i) => (
              <button key={i} onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-indigo-500 w-6" : "bg-white/20 w-2.5"}`} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
export default Projects;
