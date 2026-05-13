import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Heart } from "lucide-react";

const Footer = () => (
  <footer className="bg-[#080815] border-t border-white/5 py-10">
    <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        <p className="text-2xl font-black">
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Savan</span>
          <span className="text-white">Unagar</span>
        </p>
        <p className="text-gray-500 text-sm mt-1">Frontend Developer</p>
      </motion.div>

      <div className="flex items-center gap-3">
        {[
          { icon: Github, href: "https://github.com/SavanUnagar-dev" },
          { icon: Linkedin, href: "https://linkedin.com/in/savan-unagar-369239279" },
          { icon: Instagram, href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite" },
        ].map((s, i) => (
          <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/30 transition-all">
            <s.icon className="w-4 h-4" />
          </a>
        ))}
      </div>

      <p className="text-gray-600 text-sm flex items-center gap-1.5">
        Made with <Heart className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500" /> by Savan · © 2026
      </p>
    </div>
  </footer>
);
export default Footer;
