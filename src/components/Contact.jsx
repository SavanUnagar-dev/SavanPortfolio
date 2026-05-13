import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-[#0d0d2b] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <p className="text-indigo-400 text-sm font-semibold tracking-[0.3em] uppercase mb-3">Get in touch</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Contact <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">Have a project in mind or want to collaborate? I'd love to hear from you.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Info */}
          <motion.div initial={{ x: -60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="space-y-6">
            {[
              { icon: Mail, label: "Email", value: "savanunagar305@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 9313780379" },
              { icon: MapPin, label: "Location", value: "Ahedabad, Gujarat, India" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all group">
                <div className="w-11 h-11 rounded-xl bg-indigo-600/20 flex items-center justify-center group-hover:bg-indigo-600/40 transition-colors flex-shrink-0">
                  <item.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{item.label}</p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </div>
            ))}

            <div className="flex gap-4 pt-2">
              {[
                { icon: Github, href: "https://github.com/SavanUnagar-dev", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com/in/savan-unagar-369239279", label: "LinkedIn" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-600/10 transition-all text-sm font-medium">
                  <s.icon className="w-4 h-4" />
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: "name", label: "Your Name", type: "text", placeholder: "Savan Unagar" },
                { name: "email", label: "Email Address", type: "email", placeholder: "savan@example.com" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-sm text-gray-400 mb-1.5 block">{field.label}</label>
                  <input
                    type={field.type} name={field.name} value={form[field.name]}
                    onChange={handleChange} placeholder={field.placeholder} required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-indigo-600/5 transition-all"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm text-gray-400 mb-1.5 block">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Your message..." rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:bg-indigo-600/5 transition-all resize-none"
                />
              </div>
              <motion.button
                type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-xl hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] transition-all"
              >
                {sent ? "Message Sent! ✓" : (<><Send className="w-4 h-4" /> Send Message</>)}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
