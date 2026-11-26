import React from 'react';
import { motion } from 'framer-motion';

export const AboutStudio = ({ themeMode = 'light', onToggleTheme }) => {
  const isLight = themeMode === 'light';

  // Smooth scroll reveal animation variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section 
      id="about" 
      className={`relative w-full min-h-screen py-10 sm:py-16 lg:py-20 transition-colors duration-500 ${
        isLight ? 'text-slate-900' : 'text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Grid: Left Scrollable Content + Right Sticky Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* ==============================================================
              LEFT COLUMN: SCROLLABLE CLEAN CONTENT
              ============================================================== */}
          <div className="lg:col-span-7 space-y-12 lg:space-y-16">
            
            {/* ── 1. ABOUT US & HERO INTRO ── */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
              className="space-y-6"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight leading-[1.08]">
                About Us
              </h1>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400">
                Turning Imagination Into Interactive Experiences.
              </h3>

              <p className={`text-base sm:text-lg leading-relaxed font-sans ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}>
                We are a team of passionate developers, creators and technology enthusiasts driven by a shared ambition to push the boundaries of interactive entertainment and digital experiences. What brings us together is our love for building, experimenting and transforming ideas into reality. From developing games to exploring emerging technologies, we strive to create experiences that are engaging, innovative and meaningful.
              </p>
            </motion.div>

            {/* ── 2. WHAT WE DO ── */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
              className="space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black tracking-tight">
                What We Do
              </h2>

              <p className={`text-base sm:text-lg leading-relaxed font-sans ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}>
                Our expertise spans across game development and immersive technologies. We develop 2D and 3D games for PC and mobile platforms, alongside Augmented Reality (AR) applications, both marker-based and markerless, and Virtual Reality (VR) experiences. We combine creative thinking with technical execution to build interactive solutions that cater to diverse ideas, requirements and applications.
              </p>
            </motion.div>

            {/* ── 3. BEYOND BUILDING ── */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
              className="space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black tracking-tight">
                Beyond Building
              </h2>

              <p className={`text-base sm:text-lg leading-relaxed font-sans ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}>
                We believe in making technology accessible to everyone. Alongside our development work, we collaborate with students and aspiring creators on client projects, helping them transform concepts into functional products. We also conduct hands-on workshops and technical sessions, sharing our knowledge and introducing others to the tools, technologies and workflows behind interactive development.
              </p>
            </motion.div>

            {/* ── 4. OUR VISION ── */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={sectionVariants}
              className="space-y-5"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-black tracking-tight">
                Our Vision
              </h2>

              <p className={`text-base sm:text-lg leading-relaxed font-sans ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}>
                We aspire to grow beyond conventional game development, establishing a creative technology venture that brings together innovation, collaboration and experimentation. Whether it is developing original experiences, exploring new applications of immersive technology or empowering emerging creators, our goal is to keep building, keep learning and continually push the boundaries of what is possible.
              </p>

              <p className="text-lg sm:text-xl font-display font-black leading-relaxed pt-2">
                We don't just imagine possibilities. We build them.
              </p>
            </motion.div>

          </div>

          {/* ==============================================================
              RIGHT COLUMN: STATIC / STICKY SIMPLE IMAGE
              ============================================================== */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <img
                src="/about-studio-showcase.jpg"
                alt="About Us"
                className="w-full h-auto object-cover rounded-2xl shadow-xl max-h-[82vh]"
                loading="eager"
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutStudio;
