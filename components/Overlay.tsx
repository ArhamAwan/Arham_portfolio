import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Gamepad2, Code, Smartphone, Briefcase, MapPin, GraduationCap, Award, Cpu } from 'lucide-react';
import { PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS, CONTACT_INFO, SOCIALS, SKILLS } from '../constants';

const Section = ({ children, id, className = "" }: { children?: React.ReactNode, id: string, className?: string }) => (
  <section id={id} className={`min-h-screen flex flex-col justify-center relative p-6 md:p-20 ${className}`}>
    {children}
  </section>
);

const GlassCard = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`backdrop-blur-lg bg-white/5 border border-white/10 p-8 rounded-2xl shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_25px_rgba(217,70,239,0.2)] transition-all duration-300 ${className}`}>
    {children}
  </div>
);

export const Overlay = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-10 w-full text-white">
      
      {/* --- HERO SECTION --- */}
      <Section id="hero" className="items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-cyan-400 tracking-[0.2em] text-sm md:text-lg mb-4 font-bold uppercase">System Online</h2>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight font-cyber text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
            ARHAM<br/>TAHIR AWAN
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
            Software Engineer | MERN Stack Developer <br/>
            <span className="text-fuchsia-400 font-semibold">Building Scalable Web Apps & Real-World Solutions</span>
          </p>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToAbout}
            className="group relative px-8 py-4 bg-transparent border-2 border-cyan-400 text-cyan-400 font-cyber font-bold tracking-widest uppercase hover:bg-cyan-400 hover:text-black transition-colors duration-300"
          >
            <span className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              Initialize
            </span>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></div>
          </motion.button>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10"
        >
          <ArrowDown className="w-8 h-8 text-white/50" />
        </motion.div>
      </Section>

      {/* --- ABOUT SECTION --- */}
      <Section id="about">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
              01. ABOUT ME
            </h2>
            <GlassCard>
              <p className="text-lg md:text-xl leading-relaxed text-gray-200 mb-6">
                I am a versatile <span className="text-cyan-400 font-semibold">Software Engineer</span> currently working as a MERN Stack Developer Intern at <span className="text-fuchsia-400">DevGate</span>.
                <br /><br />
                My expertise lies in building full-stack applications with <span className="text-fuchsia-400">MongoDB, Express.js, React, and Node.js</span>. I also have experience with Mendix, Python, and developing real-world systems like vehicle tracking and automation.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-blue-900/30 border border-blue-500/30 rounded text-blue-300 font-cyber text-sm">MERN Stack</div>
                <div className="px-4 py-2 bg-cyan-900/30 border border-cyan-500/30 rounded text-cyan-300 font-cyber text-sm">React.js</div>
                <div className="px-4 py-2 bg-green-900/30 border border-green-500/30 rounded text-green-300 font-cyber text-sm">Node.js</div>
                <div className="px-4 py-2 bg-yellow-900/30 border border-yellow-500/30 rounded text-yellow-300 font-cyber text-sm">Python</div>
                <div className="px-4 py-2 bg-fuchsia-900/30 border border-fuchsia-500/30 rounded text-fuchsia-300 font-cyber text-sm">Mendix</div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </Section>

      {/* --- SKILLS SECTION --- */}
      <Section id="skills">
        <div className="max-w-6xl mx-auto w-full">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-left text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400"
          >
            02. SKILL MATRIX
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SKILLS.map((skillGroup, index) => (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="h-full">
                   <div className="flex items-center gap-3 mb-6">
                      <Cpu className="text-cyan-400 w-6 h-6" />
                      <h3 className="text-2xl font-bold text-white font-cyber">{skillGroup.category}</h3>
                   </div>
                   <div className="flex flex-wrap gap-3">
                     {skillGroup.items.map((skill) => (
                       <div key={skill} className="px-3 py-2 bg-white/5 hover:bg-fuchsia-500/20 border border-white/10 hover:border-fuchsia-500/50 rounded transition-all duration-300 cursor-default">
                          <span className="text-gray-300 text-sm font-mono tracking-wide">{skill}</span>
                       </div>
                     ))}
                   </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* --- PROJECTS SECTION --- */}
      <Section id="projects">
        <div className="max-w-6xl mx-auto w-full">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-right text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-fuchsia-400"
          >
            03. SELECTED PROJECTS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="h-full group flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] uppercase font-cyber tracking-widest text-fuchsia-400 border border-fuchsia-500/50 px-2 py-1 rounded">
                      {project.tag}
                    </span>
                    {project.featured && <Code className="text-cyan-400 w-5 h-5 animate-pulse" />}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-300 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-6 text-sm leading-relaxed flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs text-gray-500 font-mono">#{t}</span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* --- EXPERIENCE SECTION --- */}
      <Section id="experience">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-cyber font-bold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
            04. EXPERIENCE LOG
          </h2>
          
          <div className="relative border-l-2 border-cyan-900 ml-4 md:ml-0 space-y-8">
            {EXPERIENCE.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-9 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_#22d3ee] z-10"></div>
                
                <GlassCard className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <span className="hidden md:block text-gray-600">|</span>
                    <span className="text-fuchsia-400 font-cyber">{exp.company}</span>
                  </div>
                  <span className="text-sm text-cyan-300/60 font-mono mb-4 block">{exp.year}</span>
                  <p className="text-gray-300 max-w-lg">
                    {exp.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* --- EDUCATION & CERTIFICATIONS --- */}
      <Section id="education">
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Education Column */}
          <div>
             <h2 className="text-3xl md:text-4xl font-cyber font-bold mb-8 text-white flex items-center gap-3">
               <GraduationCap className="text-fuchsia-400" />
               05. EDUCATION
             </h2>
             <div className="space-y-6">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <GlassCard className="p-6">
                      <h3 className="text-xl font-bold text-cyan-300">{edu.degree}</h3>
                      <p className="text-gray-300 mt-1">{edu.institution}</p>
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-sm text-gray-500 font-mono">{edu.year}</span>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
             </div>
          </div>

          {/* Certifications Column */}
          <div>
            <h2 className="text-3xl md:text-4xl font-cyber font-bold mb-8 text-white flex items-center gap-3">
               <Award className="text-cyan-400" />
               06. CERTIFIED
             </h2>
             <div className="grid grid-cols-1 gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex justify-between items-center hover:bg-white/10 transition-colors">
                      <div>
                        <h4 className="font-bold text-white">{cert.name}</h4>
                        <p className="text-xs text-gray-400">{cert.issuer}</p>
                      </div>
                      <span className="text-xs font-mono text-fuchsia-400 border border-fuchsia-500/30 px-2 py-1 rounded">{cert.year}</span>
                    </div>
                  </motion.div>
                ))}
             </div>
          </div>
          
        </div>
      </Section>

      {/* --- FOOTER / CONTACT --- */}
      <Section id="contact" className="min-h-[50vh] justify-end pb-10">
        <GlassCard className="text-center py-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-cyber font-bold mb-6 text-white"
          >
            LET'S CONNECT
          </motion.h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Currently looking for new opportunities in Software Engineering.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {SOCIALS.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-white/5 rounded-full hover:bg-cyan-500 hover:text-black transition-all duration-300 group flex items-center gap-2"
              >
                <social.icon className="w-6 h-6" />
                <span className="hidden group-hover:block text-sm font-bold">{social.name}</span>
              </a>
            ))}
          </div>
          
          <div className="flex flex-col items-center gap-2 text-gray-500 text-sm">
             <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {CONTACT_INFO.location}
             </div>
             <div>{CONTACT_INFO.phone}</div>
             <div>{CONTACT_INFO.email}</div>
          </div>
          
          <div className="mt-10 text-xs text-gray-700 font-mono">
            © {new Date().getFullYear()} Arham Tahir Awan. Built with React Three Fiber.
          </div>
        </GlassCard>
      </Section>
    </div>
  );
};