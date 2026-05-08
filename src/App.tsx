/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useSpring, 
  useInView,
  useTransform
} from 'motion/react';
import { 
  Video, 
  Youtube, 
  Cpu, 
  Layout, 
  Code2, 
  Instagram, 
  ArrowRight, 
  Mail, 
  Github, 
  Linkedin,
  MessageSquare,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Play
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
}

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

// --- Constants ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Bhakti YouTube Channel",
    category: "Video Content",
    image: "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?q=80&w=800&h=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 2,
    title: "Gaming Shorts Project",
    category: "Video Editing",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&h=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 3,
    title: "AI Generated Story Videos",
    category: "AI Tools",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&h=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 4,
    title: "Professional Portfolio Websites",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&h=600&auto=format&fit=crop",
    link: "#"
  },
  {
    id: 5,
    title: "Creative Landing Pages",
    category: "Frontend Dev",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&h=600&auto=format&fit=crop",
    link: "#"
  }
];

const SKILLS: Skill[] = [
  { name: "Video Editing", icon: <Video className="w-5 h-5" />, level: 98 },
  { name: "Web Designing", icon: <Layout className="w-5 h-5" />, level: 97 },
  { name: "Frontend Development", icon: <Code2 className="w-5 h-5" />, level: 95 },
  { name: "AI Tools", icon: <Cpu className="w-5 h-5" />, level: 99 },
  { name: "YouTube Content Creation", icon: <Youtube className="w-5 h-5" />, level: 96 },
];

const SERVICES: Service[] = [
  { 
    title: "Web Designing", 
    description: "Creating bespoke, high-conversion websites optimized for performance and aesthetic appeal.",
    icon: <Layout className="w-8 h-8" />
  },
  { 
    title: "YouTube Branding", 
    description: "Comprehensive branding strategy for content creators, from channel arts to identity design.",
    icon: <Youtube className="w-8 h-8" />
  },
  { 
    title: "AI Content Creation", 
    description: "Leveraging cutting-edge AI to generate scripts, voices, and stunning visual storyboards.",
    icon: <Sparkles className="w-8 h-8" />
  },
  { 
    title: "Thumbnail Design", 
    description: "High-CTR thumbnails designed to make your videos stand out in a crowded feed.",
    icon: <Play className="w-8 h-8" />
  }
];

// --- Sub-components ---

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHover = () => setIsHovering(true);
    const handleUnhover = () => setIsHovering(false);

    window.addEventListener('mousemove', moveCursor);
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <>
      <div 
        className="custom-cursor hidden md:block" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovering ? 2 : 1})`,
          opacity: isHovering ? 0.3 : 1
        }} 
      />
      <div 
        className="cursor-follower hidden md:block" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovering ? 0 : 1})`
        }} 
      />
    </>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => {
  return (
    <div className="mb-12">
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.2em] font-semibold mb-2 block"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold font-display"
      >
        {children}
      </motion.h2>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        className="h-1 bg-gold mt-4 rounded-full"
      />
    </div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-dark z-[100] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative"
        >
          <motion.div 
            animate={{ 
              rotate: 360,
              borderRadius: ["20%", "20%", "50%", "50%", "20%"]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-2 border-gold border-t-transparent"
          />
          <motion.span 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute top-20 left-1/2 -translate-x-1/2 text-gold text-xs tracking-widest uppercase"
          >
            Rudransh
          </motion.span>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen selection:bg-gold selection:text-dark">
      <CustomCursor />
      
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[70] origin-left"
        style={{ scaleX }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 py-6 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-display z-50 flex items-center gap-2"
        >
          <span className="w-8 h-8 rounded-full bg-gold flex items-center justify-center text-dark text-sm">R</span>
          <span className="tracking-tighter uppercase whitespace-nowrap">Rudransh</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 glass px-8 py-3 rounded-full">
          {['About', 'Skills', 'Portfolio', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-xs uppercase tracking-widest font-medium hover:text-gold transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <motion.a 
          href="https://wa.me/916264180889?text=Hello%20Rudransh%2C%20I%20want%20to%20work%20with%20you."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block glass px-6 py-2 rounded-full text-xs uppercase tracking-widest font-bold bg-gold text-dark border-gold hover:bg-gold-light transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]"
        >
          Hire Me
        </motion.a>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-dark/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
            >
              {['About', 'Skills', 'Portfolio', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-display font-light uppercase tracking-tighter hover:text-gold transition-colors"
                >
                  {item}
                </a>
              ))}
              <motion.a 
                href="https://wa.me/916264180889?text=Hello%20Rudransh%2C%20I%20want%20to%20work%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="mt-4 px-10 py-4 bg-gold text-dark rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                Hire Me
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* --- Hero Section --- */}
        <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 z-0">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] animate-pulse" />
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="relative z-10 text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold font-semibold uppercase tracking-[0.4em] mb-6 block text-sm">Welcome to my universe</span>
              <h1 className="text-6xl md:text-9xl font-bold font-display uppercase tracking-tighter leading-none mb-8">
                Hi, I'm <span className="text-gold-gradient">Rudransh</span>
              </h1>
              <p className="text-lg md:text-2xl text-white/60 font-light max-w-2xl mx-auto mb-12">
                Creative Developer • Video Creator • Web Designer
              </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a href="#portfolio" className="px-10 py-5 bg-gold text-dark rounded-full font-bold uppercase tracking-widest text-xs hover:bg-gold-light hover:scale-105 transition-all flex items-center justify-center gap-2 group">
                View Work <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-10 py-5 glass border-white/20 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 hover:scale-105 transition-all text-center">
                Contact Me
              </a>
            </motion.div>
          </div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-12 flex flex-col items-center gap-2 opacity-30"
          >
            <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-white/50" />
          </motion.div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-24 px-6 md:px-12 bg-dark relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center justify-center">
              <SectionHeading subtitle="Who am I">About Me</SectionHeading>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xl md:text-2xl text-white/70 font-light leading-relaxed mb-16"
              >
                I am a multidisciplinary creator based at the intersection of technology and art. My journey started with a passion for video storytelling, which evolved into building immersive web experiences and exploring AI as a creative partner.
              </motion.p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
                {[
                  { label: "Completed Projects", value: "85+" },
                  { label: "Video Creations", value: "150+" },
                  { label: "Websites Built", value: "35+" },
                  { label: "AI Workflows", value: "10+" }
                ].map((stat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="glass p-6 rounded-2xl border-white/5"
                  >
                    <span className="text-3xl font-display font-bold text-gold block mb-1">{stat.value}</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-bold">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="py-24 px-6 md:px-12 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
              <SectionHeading subtitle="Technical Expertise">My Skills</SectionHeading>
              <p className="text-white/40 max-w-sm mb-12 md:mb-0">A toolkit built of modern frameworks, creative software, and AI-driven workflows.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {SKILLS.map((skill, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass p-8 rounded-3xl group border-white/5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-dark transition-all">
                    {skill.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-4">{skill.name}</h3>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                      className="h-full bg-gold relative shadow-[0_0_15px_rgba(212,175,55,0.5)]"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
                    </motion.div>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Expert Level</span>
                    <span className="text-[11px] font-bold text-gold font-display">{skill.level}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Portfolio Section --- */}
        <section id="portfolio" className="py-24 px-6 md:px-12 bg-dark">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="Selected Works">Featured Projects</SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, idx) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative rounded-[2rem] overflow-hidden aspect-[4/5] md:aspect-square"
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gold text-[10px] uppercase font-bold tracking-[0.3em] mb-2">{project.category}</span>
                    <h3 className="text-2xl font-display font-bold mb-6">{project.title}</h3>
                    <div className="flex gap-4">
                       <button className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-gold hover:text-dark transition-all">
                         <ExternalLink className="w-5 h-5" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden lg:flex flex-col items-center justify-center glass rounded-[2rem] border-dashed border-white/20 p-12 text-center"
              >
                <div className="w-20 h-20 rounded-full border border-gold/30 flex items-center justify-center text-gold mb-6">
                  <ArrowRight className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">Your Project Here?</h3>
                <p className="text-sm text-white/40 mb-8 lowercase tracking-tight">Let's create something extraordinary together.</p>
                <button className="text-xs uppercase tracking-widest font-bold text-gold hover:underline">Get started</button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section className="py-24 px-6 md:px-12 bg-surface relative">
          <div className="max-w-7xl mx-auto">
            <SectionHeading subtitle="What I offer">My Services</SectionHeading>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES.map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="glass p-12 rounded-[2.5rem] flex flex-col md:flex-row gap-8 items-start border-white/5 hover:border-gold/20 transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(212,175,55,0.15)] group"
                >
                  <div className="p-6 bg-gold/5 rounded-3xl text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-dark transition-all duration-500">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-white/60 leading-relaxed max-w-md">{service.description}</p>
                    <button className="mt-8 flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-gold group-hover:gap-4 transition-all">
                      Inquire now <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Testimonials --- */}
        <section className="py-24 px-6 md:px-12 bg-dark">
          <div className="max-w-7xl mx-auto text-center mb-16">
             <SectionHeading subtitle="Success Stories">Clients Feedback</SectionHeading>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              { 
                name: "Client Feedback 1", 
                role: "Content Creator", 
                text: "The motion graphics and branding work exceeded my expectations. Professional and timely delivery.",
                img: "https://i.pravatar.cc/150?u=1"
              },
              { 
                name: "Happy Client", 
                role: "Web Client", 
                text: "My portfolio website is modern and fast. The attention to detail in the design is impressive.",
                img: "https://i.pravatar.cc/150?u=2"
              },
              { 
                name: "Creator Feedback", 
                role: "Video Project", 
                text: "Great experience working on our AI video storyboards. The creative input was very valuable.",
                img: "https://i.pravatar.cc/150?u=3"
              }
            ].map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="glass p-10 rounded-[2rem] border-white/5 relative"
              >
                <div className="flex items-center gap-4 mb-8">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full grayscale border border-gold/30" />
                  <div className="text-left">
                    <h4 className="font-bold">{t.name}</h4>
                    <span className="text-[10px] text-gold uppercase font-bold tracking-widest">{t.role}</span>
                  </div>
                  <MessageSquare className="ml-auto w-6 h-6 text-white/10" />
                </div>
                <p className="text-left text-white/60 italic leading-relaxed">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-24 px-6 md:px-12 bg-dark">
          <div className="max-w-7xl mx-auto glass rounded-[3rem] p-12 md:p-24 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 blur-[150px] -translate-y-1/2 translate-x-1/2" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <SectionHeading subtitle="Get in touch">Let's Talk About Your Project</SectionHeading>
                <p className="text-xl text-white/50 font-light mb-12">I'm currently available for freelance work and collaborations. Reach out and let's make magic happen.</p>
                
                <div className="flex flex-col gap-6">
                  <a href="mailto:Rudranshailani92@gmail.com" className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-gold group-hover:text-dark transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest block">Email me</span>
                      <span className="text-lg font-display font-medium group-hover:text-gold transition-colors">Rudranshailani92@gmail.com</span>
                    </div>
                  </a>
                  <a href="https://instagram.com/black_rudd" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center group-hover:bg-gold group-hover:text-dark transition-all">
                      <Instagram className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest block">DM on Instagram</span>
                      <span className="text-lg font-display font-medium group-hover:text-gold transition-colors">@black_rudd</span>
                    </div>
                  </a>
                </div>

                <div className="flex gap-4 mt-12">
                   {[Github, Youtube, Linkedin].map((Icon, i) => (
                      <button key={i} className="p-4 glass rounded-xl hover:bg-gold hover:text-dark transition-all">
                         <Icon className="w-5 h-5" />
                      </button>
                   ))}
                </div>
              </div>

              <div className="glass p-10 rounded-[2rem] border-white/5">
                <form className="grid grid-cols-1 gap-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 pl-4">Full Name</label>
                       <input type="text" placeholder="John Doe" className="bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-gold transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                       <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 pl-4">Email Address</label>
                       <input type="email" placeholder="john@example.com" className="bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-gold transition-colors" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/40 pl-4">Your Message</label>
                    <textarea rows={4} placeholder="Tell me about your project..." className="bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-gold transition-colors resize-none" />
                  </div>
                  <button className="w-full py-5 bg-gold text-dark rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-gold-light hover:scale-[1.02] active:scale-95 transition-all">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 md:px-12 bg-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold font-display uppercase tracking-tight">
            Rudransh<span className="text-gold">.</span>
          </div>
          
          <div className="flex gap-8">
            {['Home', 'About', 'Works', 'Privacy'].map(item => (
              <a key={item} href="#" className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 hover:text-gold transition-colors">
                {item}
              </a>
            ))}
          </div>

          <p className="text-[10px] uppercase tracking-widest font-medium text-white/30">
            &copy; {new Date().getFullYear()} Rudransh. Crafted with passion.
          </p>
        </div>
      </footer>
    </div>
  );
}
