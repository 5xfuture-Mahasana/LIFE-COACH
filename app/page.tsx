'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Star, 
  User, 
  Target, 
  Zap,
  Menu,
  X,
  Instagram,
  Linkedin,
  Twitter,
  Plus
} from 'lucide-react';

export default function CoachingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const aboutRef = useRef(null);
  const { scrollYProgress: aboutScrollProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });
  const { scrollYProgress: globalScrollProgress } = useScroll();
  const y = useTransform(aboutScrollProgress, [0, 1], [0, 100]);

  const testimonials = [
    {
      name: "Ryan Martinez",
      age: 39,
      text: "The coaching sessions were a deeply transformative experience. I left feeling rejuvenated and more connected to my true self. The guidance I received helped me release emotional blockages and gain a clearer vision for my life's path.",
      rating: 5
    },
    {
      name: "Mark Williams",
      age: 45,
      text: "I reached out during a period of uncertainty in my career. The coaching helped me understand my strengths better and gave me the tools to communicate more effectively. My confidence is now stronger, and I feel more secure in my decisions.",
      rating: 5
    },
    {
      name: "Jessica Patel",
      age: 32,
      text: "After years of feeling stuck, working with this coach was a breakthrough. The personalized plan helped me set realistic goals and actually achieve them. I've developed a sense of calm and purpose I never thought possible.",
      rating: 5
    },
    {
      name: "Emily Thompson",
      age: 29,
      text: "Mindset transformation has been life-changing—my stress and anxiety have significantly reduced. I now approach challenges with a success-oriented mindset and feel much more in control of my future.",
      rating: 5
    }
  ];

  const faqs = [
    {
      q: "What is life coaching?",
      a: "Life coaching is a collaborative process that helps individuals identify their goals, overcome obstacles, and make positive changes in various areas of their lives. It focuses on the present and future, helping you bridge the gap between where you are and where you want to be."
    },
    {
      q: "How will coaching help me?",
      a: "Coaching provides clarity, accountability, and practical strategies. It helps you break through limiting beliefs, improve your mindset, and develop actionable plans to achieve your personal and professional goals."
    },
    {
      q: "How long does it take to see results?",
      a: "While some clients experience immediate shifts in perspective, significant transformation typically occurs over 3 to 6 months of consistent work. The timeline varies depending on your individual goals and commitment."
    },
    {
      q: "Do you offer online sessions?",
      a: "Yes, I offer both in-person and online sessions via secure video conferencing, allowing us to work together regardless of your location."
    }
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-neutral-50 to-violet-50/30 selection:bg-[#5B21B6]/10 selection:text-[#5B21B6]">
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      
      {/* Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#5B21B6] origin-left z-[60]"
        style={{ scaleX: globalScrollProgress }}
      />

      {/* Background Aura */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay" />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
            rotate: [0, 45, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-violet-300/20 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, -50, 0],
            rotate: [0, -45, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-300/20 blur-[120px] rounded-full"
        />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto mt-4 rounded-full bg-white/40 backdrop-blur-xl border border-white/20 shadow-2xl shadow-violet-500/5">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="w-10 h-10 bg-[#5B21B6] rounded-full flex items-center justify-center shadow-lg shadow-violet-500/30"
          >
            <div className="w-5 h-5 bg-white rounded-sm rotate-45" />
          </motion.div>
          <span className="font-serif text-2xl font-light tracking-tighter">CLARITY</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-semibold text-gray-500">
          <a href="#about" className="hover:text-[#5B21B6] transition-all relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#5B21B6] transition-all group-hover:w-full" />
          </a>
          <a href="#services" className="hover:text-[#5B21B6] transition-all relative group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#5B21B6] transition-all group-hover:w-full" />
          </a>
          <a href="#testimonials" className="hover:text-[#5B21B6] transition-all relative group">
            Testimonials
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#5B21B6] transition-all group-hover:w-full" />
          </a>
          <a href="#faq" className="hover:text-[#5B21B6] transition-all relative group">
            FAQ
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#5B21B6] transition-all group-hover:w-full" />
          </a>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "#4C1D95" }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#5B21B6] text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold transition-all shadow-xl shadow-violet-500/20"
        >
          Consultation
        </motion.button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 py-12 md:px-12 max-w-7xl mx-auto overflow-hidden">
        {/* Background Marquee */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none opacity-[0.02] select-none [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
          <div className="whitespace-nowrap flex animate-marquee text-[20vw] font-serif font-black italic uppercase tracking-tighter">
            <span>CLARITY • PURPOSE • GROWTH •&nbsp;</span>
            <span>CLARITY • PURPOSE • GROWTH •&nbsp;</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center w-full relative z-10">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-[1px] w-12 bg-[#5B21B6]" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#5B21B6]">
                Est. 2026 — Life Coaching
              </span>
            </motion.div>
            
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  }
                }
              }}
              className="text-7xl md:text-9xl font-serif leading-[0.85] mb-8 tracking-tighter"
            >
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="block font-light"
              >
                Transform
              </motion.span>
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="block italic text-[#5B21B6]"
              >
                Your Life
              </motion.span>
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                className="block font-light text-3xl md:text-4xl mt-4 tracking-normal opacity-60"
              >
                With Clarity & Purpose
              </motion.span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg text-gray-500 mb-12 max-w-md leading-relaxed font-light"
            >
              Helping you overcome challenges, gain direction, and create a life you truly love through bespoke coaching.
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#000000" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-[#1A1A1A] text-white px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold transition-all shadow-2xl"
              >
                Start Journey
              </motion.button>
              
              <motion.button 
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#4C1D95",
                  boxShadow: "0 0 25px rgba(91, 33, 182, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-[#5B21B6] text-white px-10 py-5 rounded-full text-sm uppercase tracking-widest font-bold transition-all shadow-lg"
              >
                Book Free Consultation
              </motion.button>

              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                    <Image src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" width={40} height={40} />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-[#F5F3FF] flex items-center justify-center text-[10px] font-bold text-[#5B21B6]">
                  +50
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto">
              {/* Vertical Rail Text */}
              <div className="absolute -left-12 top-1/2 -translate-y-1/2 hidden xl:block">
                <span className="writing-vertical-rl rotate-180 text-[10px] uppercase tracking-[0.5em] text-gray-300 font-bold">
                  Inner Peace • Growth • Purpose
                </span>
              </div>

              <div className="absolute inset-0 border border-[#5B21B6]/10 rounded-[4rem] translate-x-6 translate-y-6 -z-10" />
              
              <div className="relative h-full w-full overflow-hidden rounded-[3.5rem] shadow-2xl">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="h-full w-full"
                >
                  <Image 
                    src="https://picsum.photos/seed/coaching-hero/1200/1500"
                    alt="Calm coaching session"
                    fill
                    className="object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-1000"
                    priority
                  />
                </motion.div>
                
                {/* Floating Feature Bubble */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-12 -left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/20 max-w-[200px]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Live Now</span>
                  </div>
                  <p className="text-xs font-medium text-gray-800 leading-tight">Join 200+ others in our clarity workshop.</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Highlights - Numbered Grid */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-32 border-y border-gray-100 bg-white/40 backdrop-blur-sm relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,_rgba(91,33,182,0.05),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {[
              { num: "01", title: "Mindset", desc: "Release stress and past limitations" },
              { num: "02", title: "Clarity", desc: "Gain insight into your true direction" },
              { num: "03", title: "Growth", desc: "Align with your highest potential" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ 
                  y: -12, 
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  boxShadow: "0 30px 60px -12px rgba(91, 33, 182, 0.1)"
                }}
                className="p-16 transition-all group rounded-[3rem]"
              >
                <span className="block font-serif text-6xl text-gray-100 group-hover:text-[#5B21B6]/20 transition-all duration-700 mb-8">{item.num}</span>
                <h3 className="text-2xl font-serif mb-6 tracking-tight">{item.title}</h3>
                <p className="text-base text-gray-500 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Section - Luxury Split */}
      <motion.section 
        id="about" 
        ref={aboutRef}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-32 px-6 md:px-12 max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
              className="aspect-[3/4] relative rounded-[10rem] overflow-hidden border border-gray-100 shadow-2xl"
            >
              <motion.div style={{ y }} className="absolute inset-0">
                <Image 
                  src="https://picsum.photos/seed/coach-portrait/1000/1300"
                  alt="Life Coach Portrait"
                  fill
                  className="object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000 scale-110"
                />
              </motion.div>
            </motion.div>
            
            {/* Vertical Text Element */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 hidden md:block">
              <span className="writing-vertical-rl text-[10px] uppercase tracking-[1em] text-gray-200 font-bold">
                TRANSFORMATION
              </span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">About Me</span>
              <div className="h-[1px] w-12 bg-gray-200" />
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-[0.9] tracking-tighter">
              <span className="block font-light">I&rsquo;m Here to</span>
              <span className="block italic text-[#5B21B6]">Guide You.</span>
            </h2>

            <p className="text-xl text-gray-500 mb-12 leading-relaxed font-light italic">
              &ldquo;I believe that everyone has the potential to live a life of deep meaning and joy. My role is to help you find the key.&rdquo;
            </p>

            <p className="text-gray-600 mb-12 leading-relaxed">
              I&rsquo;m a certified life coach dedicated to helping individuals break through limitations, gain clarity, and build a purposeful life. Through proven coaching methods, I help you unlock your potential and take confident action toward your goals.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {[
                { label: "Experience", value: "10+ Years" },
                { label: "Clients", value: "500+" },
                { label: "Workshops", value: "120+" },
                { label: "Success Rate", value: "98%" }
              ].map((stat, i) => (
                <div key={i} className="border-l border-gray-100 pl-6">
                  <span className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1">{stat.label}</span>
                  <span className="block text-2xl font-serif">{stat.value}</span>
                </div>
              ))}
            </div>

            <motion.button 
              whileHover={{ x: 10, scale: 1.02, color: "#4C1D95" }}
              className="flex items-center gap-4 text-sm uppercase tracking-widest font-bold text-[#5B21B6] group transition-all"
            >
              Learn More About My Method
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Services Section - Bento Grid */}
      <motion.section 
        id="services" 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-32 bg-[#1A1A1A] text-white overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-500 mb-4 block">Services</span>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter leading-none">
                <span className="block font-light">Tailored</span>
                <span className="block italic text-violet-400">Solutions.</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Every journey is unique. I provide bespoke coaching experiences designed to meet you exactly where you are.
            </p>
          </div>
          
          <div className="grid md:grid-cols-12 gap-6">
            <motion.div 
              whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.6)" }}
              className="md:col-span-8 relative aspect-[16/9] rounded-[3rem] overflow-hidden group transition-all"
            >
              <Image src="https://picsum.photos/seed/service1/1200/800" alt="Life Coaching" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-12 left-12">
                <h3 className="text-3xl font-serif mb-2">Life Coaching</h3>
                <p className="text-gray-300 text-sm max-w-xs">Gain clarity, set goals, and build a clear path forward.</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(124, 58, 237, 0.4)" }}
              className="md:col-span-4 relative aspect-square md:aspect-auto rounded-[3rem] overflow-hidden group bg-violet-600 p-12 flex flex-col justify-between transition-all"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                <Zap className="text-white w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-serif mb-4">Mindset Transformation</h3>
                <p className="text-violet-200 text-sm">Break limiting beliefs and develop a success-oriented mindset.</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.15)" }}
              className="md:col-span-4 relative aspect-square md:aspect-auto rounded-[3rem] overflow-hidden group bg-white text-black p-12 flex flex-col justify-between transition-all"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                <Target className="text-black w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-serif mb-4">Personal Growth</h3>
                <p className="text-gray-500 text-sm">Improve confidence, habits, and overall life direction.</p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(0, 0, 0, 0.6)" }}
              className="md:col-span-8 relative aspect-[16/9] rounded-[3rem] overflow-hidden group transition-all"
            >
              <Image src="https://picsum.photos/seed/service4/1200/800" alt="Workshops" fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-12 left-12">
                <h3 className="text-3xl font-serif mb-2">Group Workshops</h3>
                <p className="text-gray-300 text-sm max-w-xs">Transform alongside a community of like-minded individuals.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Quote Section - Atmospheric */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="relative py-48 overflow-hidden bg-white"
      >
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_#5B21B6_0%,_transparent_70%)]" />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <span className="text-6xl font-serif text-gray-100 block mb-8">&ldquo;</span>
            <blockquote className="text-4xl md:text-6xl font-serif text-gray-800 leading-[1.1] tracking-tighter italic">
              I hold a space for you to be <span className="text-[#5B21B6]">fully seen</span> and heard—this is when transformation begins.
            </blockquote>
            <span className="text-6xl font-serif text-gray-100 block mt-8">&rdquo;</span>
          </motion.div>
        </div>
      </motion.section>

      {/* Process Section - Oversized Numbers */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-40 px-6 md:px-12 max-w-7xl mx-auto relative"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(91,33,182,0.03),transparent)] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-transparent via-gray-200 to-transparent" />
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-32">
          <h2 className="text-6xl md:text-9xl font-serif tracking-tighter leading-none">
            <span className="block font-light">The</span>
            <span className="block italic text-[#5B21B6]">Process.</span>
          </h2>
          <p className="text-gray-500 max-w-xs text-sm leading-relaxed border-l border-gray-100 pl-8">
            A structured journey designed to take you from where you are to where you want to be.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-24 relative">
          {/* Connecting Line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gray-100 hidden md:block" />
          
          {[
            {
              num: "01",
              title: "Consultation",
              desc: "A deep dive into your current state and future vision."
            },
            {
              num: "02",
              title: "Strategy",
              desc: "Developing a bespoke roadmap tailored to your unique needs."
            },
            {
              num: "03",
              title: "Action",
              desc: "Consistent execution with expert guidance and support."
            }
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative pt-20 group"
            >
              <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-white border-2 border-[#5B21B6] -translate-y-1/2 z-20 group-hover:scale-150 transition-transform" />
              <span className="absolute top-8 left-0 text-[10vw] font-serif font-black text-gray-400/5 -z-10 select-none group-hover:text-[#5B21B6]/10 transition-colors duration-700">{step.num}</span>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#5B21B6] opacity-40">{step.num}</span>
                <h3 className="text-2xl font-serif tracking-tight">{step.title}</h3>
              </div>
              <p className="text-gray-500 leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Testimonials Section - Glass Cards */}
      <motion.section 
        id="testimonials" 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-4 block">Kind Words</span>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">
              <span className="block font-light">Client</span>
              <span className="block italic text-[#5B21B6]">Stories.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
                className="p-10 rounded-[3rem] bg-gray-50 border border-gray-100 flex flex-col justify-between transition-all group"
              >
                <p className="text-gray-600 leading-relaxed mb-12 italic font-light">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                      <Image 
                        src={`https://picsum.photos/seed/testi${i}/100/100`} 
                        alt={testimonial.name} 
                        width={40} 
                        height={40} 
                        className="group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span className="block font-serif text-lg">{testimonial.name}</span>
                      <span className="block text-[10px] uppercase tracking-widest text-gray-400">Client</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FAQ Section - Minimalist */}
      <motion.section 
        id="faq" 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="py-32 bg-gray-50/50"
      >
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 mb-4 block">Questions</span>
            <h2 className="text-4xl font-serif tracking-tight">Common Inquiries</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item, i) => (
              <motion.div 
                key={i}
                className="bg-white rounded-3xl border border-gray-100 overflow-hidden"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-8 text-left flex items-center justify-between group"
                >
                  <span className="font-serif text-lg">{item.q}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openFaq === i ? 'bg-[#5B21B6] text-white' : 'bg-gray-50 group-hover:bg-[#5B21B6] group-hover:text-white'}`}>
                    {openFaq === i ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                {openFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-8 pb-8 text-gray-500 leading-relaxed text-sm"
                  >
                    {item.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA - Split Layout */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="relative py-32 bg-[#5B21B6] text-white overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/20 blur-[120px] rounded-full translate-x-1/2" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-8">
                Ready to <br />
                <span className="italic opacity-60">Begin?</span>
              </h2>
              <p className="text-xl text-violet-200 font-light mb-12 max-w-md">
                Your transformation starts with a single conversation. Let&rsquo;s explore what&rsquo;s possible for you.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "#F5F3FF" }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#5B21B6] px-12 py-6 rounded-full text-sm uppercase tracking-widest font-bold shadow-2xl transition-all"
              >
                Book Consultation
              </motion.button>
            </div>
            
            <div className="relative aspect-square hidden lg:block">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-white/20 rounded-full" 
              />
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border border-white/10 rounded-full" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="block text-8xl font-serif mb-2">98%</span>
                  <span className="text-xs uppercase tracking-[0.3em] font-bold opacity-60">Success Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12 relative"
      >
        {/* Back to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.1, backgroundColor: "#5B21B6" }}
          className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#1A1A1A] border border-white/10 rounded-full flex items-center justify-center shadow-2xl z-20"
        >
          <ChevronUp className="w-5 h-5" />
        </motion.button>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 bg-[#5B21B6] rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
                </div>
                <span className="font-serif text-2xl tracking-tighter">CLARITY</span>
              </div>
              <p className="text-gray-500 max-w-sm leading-relaxed">
                Empowering individuals to live with purpose, clarity, and confidence through professional life coaching.
              </p>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mb-8">Navigation</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#about" className="hover:text-white transition-all relative group inline-block">
                  About
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
                <li><a href="#services" className="hover:text-white transition-all relative group inline-block">
                  Services
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
                <li><a href="#testimonials" className="hover:text-white transition-all relative group inline-block">
                  Testimonials
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
                <li><a href="#faq" className="hover:text-white transition-all relative group inline-block">
                  FAQ
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-500 mb-8">Legal</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-all relative group inline-block">
                  Privacy Policy
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
                <li><a href="#" className="hover:text-white transition-all relative group inline-block">
                  Terms of Service
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
                <li><a href="#" className="hover:text-white transition-all relative group inline-block">
                  Cookie Policy
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
                </a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-xs text-gray-600">
              © 2026 Clarity Coaching. All rights reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-gray-600 hover:text-white transition-all hover:scale-110"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-600 hover:text-white transition-all hover:scale-110"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-600 hover:text-white transition-all hover:scale-110"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
