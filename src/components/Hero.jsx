import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Img from "../assets/savan.png";
// import CV from "../assets/My_CV_SavanUnagar.pdf";
import ThreeBackground from "./ThreeBackground";

const roles = ["Frontend Developer" , "Angular JS" , "React Js"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const current = roles[roleIndex];
    if (!isDeleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    } else {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#0d0d2b] to-[#0a0a1a]">
      <ThreeBackground />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex flex-col md:flex-row items-center gap-12 pt-20">
        <motion.div initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }} className="text-center md:text-left flex-1">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-indigo-400 text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            👋 Welcome to my portfolio
          </motion.p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">Savan</span>
          </h1>
          <div className="mt-4 h-12 flex items-center justify-center md:justify-start">
            <span className="text-2xl sm:text-3xl font-bold text-indigo-300">
              {displayed}<span className="animate-pulse text-indigo-400 ml-0.5">|</span>
            </span>
          </div>
          <p className="mt-5 text-md text-gray-400 max-w-xl mx-auto md:mx-0 leading-relaxed">
            I build fast, responsive, and beautiful web experiences. Passionate about clean code, modern UI design, and turning ideas into reality.
          </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex justify-center md:justify-start gap-3"
        >
          <a href="#projects" className="group relative px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:scale-105 whitespace-nowrap">
            <span className="relative z-10">View Projects</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            // {/* // href={CV} download="Savan-Unagar-CV.pdf" */}
            className="px-5 py-2.5 border-2 border-indigo-500 text-indigo-300 font-semibold rounded-xl transition-all duration-300 hover:bg-indigo-500/10 hover:text-white hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:scale-105 whitespace-nowrap">
            Download CV
          </a>
        </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-12 flex gap-8 justify-center md:justify-start">
            {[{ num: "2+", label: "Projects" }, { num: "6mon+", label: "Experience" }, { num: "5+", label: "Technologies" }].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-black bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">{s.num}</p>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }} className="flex-shrink-0">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30 animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute inset-4 rounded-full border border-violet-500/20 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-indigo-600/20 to-violet-600/20 blur-xl" />
            <motion.img src={Img} alt="Savan Unagar" animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] object-cover rounded-full border-2 border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.3)]"
            />
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-5 h-8 border-2 border-gray-600 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-indigo-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
export default Hero;
