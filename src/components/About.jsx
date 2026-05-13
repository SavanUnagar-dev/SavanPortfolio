import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Instagram, BookOpen } from "lucide-react";

const About = () => {
  const contactItems = [
    { icon: MapPin, text: "Ahmedabad, Gujarat, India" },
    { icon: Phone, text: "+91 9313780379" },
    { icon: Mail, text: "savanunagar305@gmail.com" },
    { icon: Linkedin, text: "LinkedIn", href: "https://linkedin.com/in/savan-unagar-369239279" },
    { icon: Github, text: "GitHub", href: "https://github.com/SavanUnagar-dev" },
    { icon: Instagram, text: "Instagram", href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=8fzdydp" },
  ];

  return (
    <section id="about" className="py-24 bg-[#0d0d2b] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-violet-600/5 blur-[80px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-10">
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.3em] uppercase mb-3">Get to know me</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">About <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Me</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ x: -60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
           <p className="text-gray-300 leading-relaxed text-lg">
            I'm <span className="font-bold text-indigo-400">Savan Unagar</span>, a passionate Frontend Developer based in Ahmedabad, Gujarat. I specialize in building responsive and dynamic web applications using <span className="text-white font-semibold">Angular.js</span>, <span className="text-white font-semibold">React.js</span>, and <span className="text-white font-semibold">Tailwind CSS</span>.
          </p>
          <p className="mt-5 text-gray-300 leading-relaxed text-lg">
            Currently working at <span className="text-indigo-400 font-semibold">Rosix Technology Pvt Ltd</span> as a Frontend Developer, where I build and maintain responsive UI components, contribute to full-scale ERP web & app projects, and perform manual testing to identify and resolve UI bugs across modules.
          </p>
          {/* <p className="mt-5 text-gray-300 leading-relaxed text-lg">
            Proficient in <span className="text-white font-semibold">HTML, CSS, JavaScript, TypeScript, and SASS</span>, with hands-on experience in Git and Manual QA Testing. I'm committed to continuous learning and love solving challenges through clean and efficient frontend code.
          </p> */}

            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-600/10 to-violet-600/10 border border-indigo-500/20">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-bold text-white">Education</h3>
              </div>
              <p className="text-gray-300 font-semibold">Natubhai V. Patel College</p>
              <p className="text-gray-400 text-sm mt-1">Bachelor of Computer Applications (BCA)</p>
              <p className="text-indigo-400 text-sm mt-1">2021 – 2024</p>
            </div>
          </motion.div>

          <motion.div initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-6">Contact Info</h3>
              <div className="space-y-4">
                {contactItems.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-indigo-600/20 flex items-center justify-center group-hover:bg-indigo-600/40 transition-colors">
                      <item.icon className="w-4 h-4 text-indigo-400" />
                    </div>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-indigo-400 transition-colors text-sm">
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-gray-300 text-sm">{item.text}</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default About;
