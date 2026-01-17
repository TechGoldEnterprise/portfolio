import React, { useState, useEffect } from 'react';
import { Github, Twitter, Linkedin, Zap, Code, Rocket, Mail, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPulseActive, setIsPulseActive] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [particles, setParticles] = useState([]);

  // Generate 5,000 optimized particles
  useEffect(() => {
    const generated = Array.from({ length: 5000 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 0.8 + 0.2,
      opacity: Math.random() * 0.3,
      drift: Math.random() * 0.02 - 0.01
    }));
    setParticles(generated);
  }, []);

  // 🚀 Ultra-Fast Scroll Handler
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrollY(y);
          const sections = ['home', 'capabilities', 'projects', 'testimonials', 'process', 'profile', 'contact'];
          for (let id of sections) {
            const el = document.getElementById(id);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= 100 && rect.bottom > 100) {
                setCurrentSection(id);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const initiateConsultation = () => {
    setIsPulseActive(true);
    setTimeout(() => {
      window.location.href = "https://wa.me/2348138570933?text=Hi%20TechGold%2C%20I%27d%20like%20to%20schedule%20a%20consultation%20for%20my%20project.";
    }, 2000);
  };

  const sendProjectBrief = () => {
    window.location.href = "mailto:techgoldenterprise@gmail.com?subject=Project%20Inquiry&body=Hi%20TechGold%2C%0A%0AI%27m%20reaching%20out%20regarding%20a%20potential%20project...";
  };

  const TerminalOverlay = () => (
    <AnimatePresence>
      {isPulseActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-start justify-center pt-20"
        >
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-2xl bg-gray-900/80 border border-cyan-500/30 rounded-lg overflow-hidden"
          >
            <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-400 text-sm ml-2">techgold-system.core</span>
            </div>
            <div className="p-6 font-mono text-cyan-400 space-y-1">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex items-center">
                <span className="text-cyan-300 mr-2">[Core]</span> Consultation request received...
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex items-center">
                <span className="text-green-400 mr-2">[Auth]</span> Identity verified.
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="flex items-center">
                <span className="text-cyan-300 mr-2">[Link]</span> Establishing secure channel...
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }} className="flex items-center">
                <span className="text-green-400 mr-2">[✓]</span> WhatsApp protocol engaged.
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="flex items-center">
                <span className="text-cyan-300 mr-2">[→]</span> Forwarding to operator: <span className="text-white">TechGold</span>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="mt-4 text-center">
                <div className="inline-block animate-pulse">⋯</div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const TechStackModule = ({ title, children, bgColor }) => (
    <motion.div
      whileHover={{ y: -8 }}
      className={`rounded-2xl p-6 backdrop-blur-sm border border-gray-700/50 relative overflow-hidden ${bgColor}`}
    >
      <h3 className="text-2xl font-bold mb-4 text-white">{title}</h3>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );

  const ProjectCapsule = ({ codename, name, techStack }) => (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="relative w-48 h-48 flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full border-2 border-gray-700/50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">{codename}</div>
          <div className="text-lg font-bold text-white">{name}</div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 rounded-full border-2 border-cyan-500/30 flex items-center justify-center pointer-events-none"
      >
        <div className="text-xs text-cyan-400/80">{techStack.join(' • ')}</div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-x-hidden relative">
      {/* Optimized Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {particles.map(p => {
          const driftOffset = Math.floor(scrollY / 8) * p.drift;
          return (
            <div
              key={p.id}
              className="absolute rounded-full bg-cyan-400/20"
              style={{
                left: `${p.x}%`,
                top: `${p.y + driftOffset}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity
              }}
            />
          );
        })}
      </div>

      <TerminalOverlay />

      {/* ✅ Glowing Navbar — Instant at 20px */}
      {scrollY > 20 && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="fixed top-0 left-0 w-full z-50"
          style={{
            background: 'rgba(15, 15, 27, 0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(56, 189, 248, 0.15)',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.2)',
            willChange: 'transform, opacity'
          }}
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Glowing Logo */}
              <div className="flex items-center space-x-2">
                <span
                  className="text-xl font-bold"
                  style={{
                    textShadow: '0 0 10px rgba(56, 189, 248, 0.5)',
                    WebkitTextStroke: '0.4px rgba(79, 70, 229, 0.3)'
                  }}
                >
                  <span className="bg-clip-text text-transparent"
                    style={{
                      background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                      WebkitBackgroundClip: 'text'
                    }}
                  >
                    Tech
                  </span>
                  <span className="text-white ml-0.5">Gold</span>
                </span>
                <Rocket className="w-5 h-5 text-cyan-400 animate-pulse" />
              </div>

              {/* Desktop Tabs */}
              <div className="hidden md:flex space-x-5">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'capabilities', label: 'Capabilities' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'testimonials', label: 'Clients' },
                  { id: 'process', label: 'Process' },
                  { id: 'profile', label: 'Profile' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ textShadow: '0 0 8px rgba(56, 189, 248, 0.6)', y: -1 }}
                    onClick={() => {
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`px-3 py-2 text-sm font-medium transition-all ${
                      currentSection === item.id ? 'text-cyan-300' : 'text-gray-300'
                    }`}
                    style={{
                      textShadow: currentSection === item.id ? '0 0 10px rgba(56, 189, 248, 0.5)' : 'none',
                      WebkitTextStroke: currentSection === item.id ? '0.3px rgba(79, 70, 229, 0.2)' : 'none'
                    }}
                  >
                    {item.label}
                    {currentSection === item.id && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Mobile Menu */}
              <button 
                className="md:hidden text-gray-300 hover:text-cyan-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="md:hidden py-3 border-t border-gray-800"
              >
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'capabilities', label: 'Capabilities' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'testimonials', label: 'Clients' },
                  { id: 'process', label: 'Process' },
                  { id: 'profile', label: 'Profile' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`block w-full text-left px-3 py-2 text-sm font-medium ${
                      currentSection === item.id ? 'text-cyan-300' : 'text-gray-300'
                    }`}
                    style={{
                      textShadow: currentSection === item.id ? '0 0 8px rgba(56, 189, 248, 0.4)' : 'none'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </motion.nav>
      )}

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
        <AnimatePresence>
          {!isPulseActive && (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-5xl md:text-7xl font-black"
                style={{
                  WebkitTextStroke: '1px rgba(79, 70, 229, 0.6)',
                  textShadow: '0 0 20px rgba(56, 189, 248, 0.6)',
                  color: '#fff'
                }}
              >
                FULL-STACK
              </motion.h1>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="text-4xl md:text-6xl font-black mt-4"
                style={{
                  WebkitTextStroke: '1px rgba(22, 163, 74, 0.6)',
                  textShadow: '0 0 20px rgba(16, 185, 129, 0.6)',
                  color: '#fff'
                }}
              >
                ENGINEERING
              </motion.h2>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="mt-10 flex flex-wrap justify-center gap-5"
              >
                {['Scalable', 'Secure', 'High-Performance'].map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6 + i * 0.1 }}
                    className="px-4 py-1 text-lg font-medium rounded-lg text-cyan-300"
                    style={{
                      textShadow: '0 0 10px rgba(56, 189, 248, 0.5)',
                      WebkitTextStroke: '0.4px rgba(56, 189, 248, 0.3)'
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.5 }}
                className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={initiateConsultation}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-semibold text-white text-lg shadow-lg hover:shadow-cyan-500/30"
                >
                  Schedule Consultation
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={sendProjectBrief}
                  className="px-8 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold text-gray-200 text-lg hover:border-cyan-500/50"
                >
                  Send Project Brief
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{
                background: 'linear-gradient(90deg, #06b6d4, #8b5cf6, #10b981)',
                WebkitBackgroundClip: 'text',
                WebkitTextStroke: '0.5px rgba(79, 70, 229, 0.5)',
                textShadow: '0 0 16px rgba(147, 51, 234, 0.4)',
                color: 'transparent'
              }}
            >
              TECHNICAL CAPABILITIES
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              End-to-end engineering — from architecture to deployment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TechStackModule 
              title="Frontend"
              bgColor="bg-gradient-to-br from-cyan-900/20 to-cyan-800/10"
            >
              <div className="space-y-3">
                <div className="text-cyan-300">React • TypeScript • Framer Motion</div>
                <p className="text-gray-300 text-sm">
                  Pixel-perfect, 60fps UIs — built for conversion and clarity.
                </p>
              </div>
            </TechStackModule>

            <TechStackModule 
              title="Backend"
              bgColor="bg-gradient-to-br from-blue-900/20 to-blue-800/10"
            >
              <div className="space-y-3">
                <div className="text-blue-300">Node.js • PostgreSQL • Redis</div>
                <p className="text-gray-300 text-sm">
                  Scalable APIs and real-time data architecture.
                </p>
              </div>
            </TechStackModule>

            <TechStackModule 
              title="Infra"
              bgColor="bg-gradient-to-br from-indigo-900/20 to-indigo-800/10"
            >
              <div className="space-y-3">
                <div className="text-indigo-300">Vercel • Firebase • Serverless</div>
                <p className="text-gray-300 text-sm">
                  CI/CD, monitoring, and zero-downtime deployments.
                </p>
              </div>
            </TechStackModule>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6 bg-gray-900/30 relative">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextStroke: '0.5px rgba(79, 70, 229, 0.5)',
              textShadow: '0 0 16px rgba(147, 51, 234, 0.4)',
              color: 'transparent'
            }}
          >
            SELECTED PROJECTS
          </h2>
          <p className="text-xl text-gray-400">
            Production systems deployed for real-world impact.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-3 gap-6">
            <ProjectCapsule 
              codename="ANM-7" 
              name="Streaming Analytics" 
              techStack={['React', 'WebSockets', 'PostgreSQL']}
            />
            <ProjectCapsule 
              codename="GMR-9" 
              name="Interactive Portfolio" 
              techStack={['Next.js', 'Framer', 'Node.js']}
            />
            <ProjectCapsule 
              codename="CMS-X" 
              name="Real-Time CMS" 
              techStack={['Node.js', 'MongoDB', 'React']}
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-6 bg-gray-900/40 relative">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{
              background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 0 16px rgba(147, 51, 234, 0.3)'
            }}
          >
            Trusted by Innovators
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "Sarah K.", role: "CTO, StreamLabs", quote: "TechGold delivered a real-time dashboard that cut our response time by 70%. The code is clean, documented, and — most importantly — maintainable." },
              { name: "Alex M.", role: "Founder, GameForge", quote: "Working with TechGold was a game-changer. He doesn’t just build — he anticipates scale, edge cases, and future iterations. Worth every penny." }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <div className="font-semibold text-white">{item.name}</div>
                    <div className="text-sm text-gray-400">{item.role}</div>
                  </div>
                </div>
                <p className="text-gray-300 italic">“{item.quote}”</p>
                <div className="flex mt-4 text-yellow-400">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
            style={{
              background: 'linear-gradient(90deg, #3b82f6, #10b981)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 0 16px rgba(59, 130, 246, 0.3)'
            }}
          >
            My Engineering Process
          </motion.h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-cyan-500/30 to-transparent"></div>
            {[
              { step: 1, title: 'Discovery', desc: 'Deep-dive into goals, constraints, and success metrics' },
              { step: 2, title: 'Architecture', desc: 'System design, tech selection, and risk assessment' },
              { step: 3, title: 'Build & Iterate', desc: 'Agile cycles with weekly demos and feedback' },
              { step: 4, title: 'Deploy & Support', desc: 'Zero-downtime launch + 30-day warranty' }
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`flex mb-16 ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-1/2 flex items-center justify-end pr-8">
                  {i % 2 === 0 && (
                    <div className="text-right">
                      <div className="text-5xl font-bold text-cyan-400 mb-2">{item.step}</div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-gray-400 mt-2">{item.desc}</p>
                    </div>
                  )}
                </div>

                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 flex items-center justify-center border-4 border-gray-900 z-10">
                  <span className="text-xs font-bold text-white">{item.step}</span>
                </div>

                <div className="w-1/2 flex items-center pl-8">
                  {i % 2 !== 0 && (
                    <div>
                      <div className="text-5xl font-bold text-cyan-400 mb-2">{item.step}</div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-gray-400 mt-2">{item.desc}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Profile */}
      <section id="profile" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-shrink-0">
                <div className="relative w-28 h-28 rounded-xl overflow-hidden border-2 border-cyan-500/30">
                  <img 
                    src="https://pps.whatsapp.net/v/t61.24694-24/584040302_1397560852079969_2307628347266736305_n.jpg?ccb=11-4&oh=01_Q5Aa3AG6TiO1tROiFWKKY63TqWWqKINBr7AiPM7V6P-Ke8wAWQ&oe=693049BA&_nc_sid=5e03e0&_nc_cat=110"
                    alt="TechGold"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 
                  className="text-xl md:text-2xl font-bold text-white mb-1"
                  style={{
                    WebkitTextStroke: '0.4px rgba(79, 70, 229, 0.4)',
                    textShadow: '0 0 12px rgba(147, 51, 234, 0.4)',
                    color: 'transparent',
                    background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                    WebkitBackgroundClip: 'text'
                  }}
                >
                  Full-Stack Engineering,
                </h2>
                <h3 
                  className="text-xl md:text-2xl font-bold text-white mb-3"
                  style={{
                    WebkitTextStroke: '0.4px rgba(79, 70, 229, 0.4)',
                    textShadow: '0 0 12px rgba(79, 70, 229, 0.4)',
                    color: 'transparent',
                    background: 'linear-gradient(90deg, #3b82f6, #10b981)',
                    WebkitBackgroundClip: 'text'
                  }}
                >
                  Delivered.
                </h3>
                <p className="text-gray-300 text-base">
                  I architect full-stack systems — from resilient backends to pixel-perfect frontends —
                  where scalability, security, and speed are not features, but foundations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics */}
      <section id="metrics" className="py-20 px-6 bg-gray-900/30 relative">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16"
            style={{
              background: 'linear-gradient(90deg, #10b981, #ec4899)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 0 16px rgba(16, 185, 129, 0.3)'
            }}
          >
            Engineering Outcomes
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '98+', label: 'Lighthouse Score' },
              { value: '<100ms', label: 'TTFB' },
              { value: '60+', label: 'FPS (UI)' },
              { value: '0', label: 'Critical Bugs (Post-Launch)' }
            ].map((metric, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50"
              >
                <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">
                  {metric.value}
                </div>
                <div className="text-gray-400">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12"
            style={{
              background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0 0 16px rgba(139, 92, 246, 0.3)'
            }}
          >
            Let’s Engineer Excellence
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={initiateConsultation}
              className="py-5 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-semibold text-white shadow-lg hover:shadow-cyan-500/30"
            >
              <div className="flex items-center justify-center gap-2">
                <Rocket className="w-5 h-5" />
                <span>Schedule Consultation</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={sendProjectBrief}
              className="py-5 bg-gradient-to-r from-gray-700 to-gray-800 border border-gray-600 rounded-xl font-semibold text-gray-200 hover:border-cyan-500/50"
            >
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                <span>Send Project Brief</span>
              </div>
            </motion.button>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 text-gray-400 max-w-2xl mx-auto"
          >
            Response within 24 hours. Projects typically start within 2–3 weeks.
          </motion.p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-gray-500 text-sm font-mono mb-6">
            {[
              "techgoldenterprise@gmail.com",
              "github.com/TechGold",
              "twitter.com/TechGoldNG",
              "linkedin.com/in/techgold",
              "+234 813 857 0933"
            ].map((item, i) => (
              <div key={i} className="py-1">{item}</div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            <span
              className="text-2xl font-bold bg-clip-text text-transparent"
              style={{
                background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                textShadow: '0 0 12px rgba(147, 51, 234, 0.4)',
                WebkitTextStroke: '0.4px rgba(79, 70, 229, 0.4)'
              }}
            >
              TechGold
            </span>
            <Rocket className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;