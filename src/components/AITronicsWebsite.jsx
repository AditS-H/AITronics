import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Cpu, Brain, Zap, Users, BookOpen, Rocket, Github, Play, ArrowRight, Menu, X, Award, Coffee, Star, Target, Eye, Activity, Shield, Sparkles, TrendingUp, ChevronDown } from 'lucide-react';

const AITronicsWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);

  useEffect(() => {
    // Auto-rotate projects
    const projectInterval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % projects.length);
    }, 5000);
    
    return () => {
      clearInterval(projectInterval);
    };
  }, []);

  const stats = [
    { number: "5K+", label: "Students", icon: <Users className="w-6 h-6" /> },
    { number: "100+", label: "Projects", icon: <Cpu className="w-6 h-6" /> },
    { number: "25+", label: "Awards", icon: <Award className="w-6 h-6" /> },
    { number: "4.9", label: "Rating", suffix: "★", icon: <Star className="w-6 h-6" /> }
  ];

  const projects = [
    {
      title: "Smart Home Automation",
      category: "IoT + ML",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center",
      year: "2025",
      description: "AI-powered home automation system with voice control and predictive analytics.",
      color: "from-gray-600 to-gray-500"
    },
    {
      title: "Computer Vision Robot",
      category: "CV + Robotics", 
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&crop=center",
      year: "2024",
      description: "Autonomous robot with advanced computer vision for object detection and navigation.",
      color: "from-slate-600 to-slate-500"
    },
    {
      title: "Voice Assistant Device",
      category: "NLP + Hardware",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&h=400&fit=crop&crop=center", 
      year: "2024",
      description: "Custom voice assistant with natural language processing and smart home integration.",
      color: "from-gray-500 to-gray-400"
    },
    {
      title: "Neural Network Chip",
      category: "Hardware + AI",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop&crop=center",
      year: "2025",
      description: "Custom silicon chip optimized for neural network computations and edge AI.",
      color: "from-zinc-600 to-zinc-500"
    },
    {
      title: "Autonomous Drone",
      category: "Robotics + ML",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop&crop=center",
      year: "2024",
      description: "Self-navigating drone with AI-powered obstacle avoidance and mission planning.",
      color: "from-stone-600 to-stone-500"
    },
    {
      title: "Smart Wearable",
      category: "IoT + Health",
      image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600&h=400&fit=crop&crop=center",
      year: "2025",
      description: "Health monitoring wearable with AI-driven insights and predictive healthcare.",
      color: "from-neutral-600 to-neutral-500"
    }
  ];

  const services = [
    { 
      title: "Interactive Learning", 
      desc: "Hands-on tutorials combining theory with practical implementation",
      icon: <BookOpen className="w-8 h-8" />,
      color: "from-gray-600 to-gray-500"
    },
    { 
      title: "Project Mentorship", 
      desc: "One-on-one guidance from industry experts",
      icon: <Users className="w-8 h-8" />,
      color: "from-slate-600 to-slate-500"
    },
    { 
      title: "Hardware Kits", 
      desc: "Curated components for every project",
      icon: <Cpu className="w-8 h-8" />,
      color: "from-zinc-600 to-zinc-500"
    },
    { 
      title: "Community Support", 
      desc: "Active forums and peer collaboration",
      icon: <Rocket className="w-8 h-8" />,
      color: "from-stone-600 to-stone-500"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans">
      {/* Simple Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/20 via-black to-gray-800/20" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <h1 className="text-3xl font-black bg-gradient-to-r from-gray-300 via-gray-200 to-gray-400 bg-clip-text text-transparent">
                AITronics
              </h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {['Home', 'About', 'Works', 'Services', 'Contact'].map((item) => (
                  <a 
                    key={item}
                    href={`#${item.toLowerCase()}`} 
                    className="relative group px-3 py-2 text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {item}
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </a>
                ))}
              </div>
            </div>
            <button
              className="md:hidden relative z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl">
          {['Home', 'About', 'Works', 'Services', 'Contact'].map((item, index) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="hover:text-purple-400 transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-6 px-6 py-3 bg-gray-800/40 backdrop-blur-sm rounded-full border border-gray-600/30">
            <span className="text-gray-300 font-medium">Where Electronics Meets AI • Trusted by 5K+ Engineers</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none">
            <span className="bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
              Build The Future With
            </span>
            <br />
            <span className="bg-gradient-to-r from-gray-300 via-gray-200 to-gray-400 bg-clip-text text-transparent">
              AI-TRONICS
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Transform your passion for electronics into intelligent systems that shape tomorrow. Join the revolution where circuits meet consciousness.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-center mb-3 text-gray-400">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                  {stat.number}{stat.suffix}
                </div>
                <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold py-4 px-10 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 border border-gray-500/30">
              <span>Start Learning</span>
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
            
            <button className="flex items-center space-x-3 text-white hover:text-gray-300 transition-colors duration-300">
              <div className="w-12 h-12 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center border border-gray-600/30">
                <Play className="w-6 h-6 ml-1" />
              </div>
              <span className="font-medium">Watch Demo</span>
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-black mb-8">
                <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                  Bridging Electronics
                </span>
                <br />
                <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                  & Artificial Intelligence
                </span>
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed mb-8">
                <p>
                  AITronics empowers the next generation of engineers to create intelligent systems by bridging traditional electronics with cutting-edge AI technologies.
                </p>
                <p>
                  Through immersive hands-on learning, vibrant community collaboration, and real-world project development, we're building the foundation for tomorrow's technology leaders.
                </p>
                <p>
                  Our revolutionary approach combines deep theoretical knowledge with practical application, ensuring our students are ready for the AI-driven future.
                </p>
              </div>
              <div className="space-y-4 mb-8">
                {[
                  "Hands-on AI & Electronics Integration",
                  "Industry Expert Mentorship Program", 
                  "Cutting-edge Hardware & Software Tools",
                  "Active Community of 5K+ Engineers"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              <button className="bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 border border-gray-500/30">
                Join Our Community
              </button>
            </div>
            <div className="relative">
              <div className="bg-gray-800/20 backdrop-blur-xl rounded-3xl p-8 border border-gray-600/20">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop&crop=center"
                  alt="AI Electronics"
                  className="w-full h-[500px] object-cover rounded-2xl filter grayscale"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - COMPLETELY FIXED */}
      <section id="works" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                Revolutionary Projects
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of groundbreaking projects showcasing the perfect fusion of AI and electronics.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Project List */}
            <div className="space-y-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className={`cursor-pointer p-6 rounded-2xl border transition-all duration-300 ${
                    activeProject === index
                      ? 'bg-gray-800/30 border-gray-500/50'
                      : 'bg-white/5 border-white/10 hover:bg-gray-800/20'
                  }`}
                  onClick={() => setActiveProject(index)}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color}`}>
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-white">
                          {project.title}
                        </h3>
                        <span className="text-sm text-purple-400 font-medium">
                          {project.year}
                        </span>
                      </div>
                      <p className="text-sm text-purple-300 mb-2 font-medium">
                        {project.category}
                      </p>
                      <p className="text-gray-400">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Project Display */}
            <div className="relative">
              <div className="bg-gray-800/20 backdrop-blur-xl rounded-3xl border border-gray-600/20 overflow-hidden h-[600px]">
                {/* Project Image */}
                <div className="h-2/3 relative">
                  <img 
                    src={projects[activeProject]?.image}
                    alt={projects[activeProject]?.title}
                    className="w-full h-full object-cover filter brightness-75 grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                
                {/* Project Info */}
                <div className="h-1/3 p-6 bg-gray-900/80 backdrop-blur-sm">
                  <div className="text-center">
                    <div className={`inline-flex p-3 bg-gradient-to-br ${projects[activeProject]?.color} rounded-xl mb-4`}>
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {projects[activeProject]?.title}
                    </h3>
                    <p className="text-sm text-purple-400 font-medium mb-3">
                      {projects[activeProject]?.category} • {projects[activeProject]?.year}
                    </p>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {projects[activeProject]?.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                Comprehensive Learning Experience
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to master AI-powered electronics, from fundamentals to advanced implementations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`inline-flex p-4 bg-gradient-to-br ${service.color} rounded-2xl mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                Ready To Build The Future?
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Join our community of innovators and start your journey in AI-powered electronics today.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="space-y-8">
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">Email</div>
                  <a 
                    href="mailto:hello@aitronics.com" 
                    className="text-2xl md:text-3xl font-bold text-white hover:text-gray-300 transition-colors duration-300"
                  >
                    hello@aitronics.com
                  </a>
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">Phone</div>
                  <a 
                    href="tel:+1234567890" 
                    className="text-2xl md:text-3xl font-bold text-white hover:text-gray-300 transition-colors duration-300"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-6 font-medium">Connect With Us</div>
                  <div className="flex space-x-4">
                    {[
                      { name: 'GitHub', icon: <Github className="w-6 h-6" /> },
                      { name: 'Discord', icon: <Users className="w-6 h-6" /> },
                      { name: 'Twitter', icon: <Activity className="w-6 h-6" /> }
                    ].map((social, index) => (
                      <button
                        key={social.name}
                        className="p-4 bg-gray-700 rounded-2xl hover:bg-gray-600 transition-all duration-300 border border-gray-500/30"
                      >
                        {social.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gray-800/20 backdrop-blur-xl rounded-3xl p-8 border border-gray-600/20">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">
                      Name
                    </label>
                    <input 
                      type="text"
                      className="w-full bg-gray-900/50 border-2 border-gray-600/30 rounded-xl px-4 py-4 focus:border-gray-400 outline-none transition-all duration-300 text-white placeholder-gray-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">
                      Email
                    </label>
                    <input 
                      type="email"
                      className="w-full bg-gray-900/50 border-2 border-gray-600/30 rounded-xl px-4 py-4 focus:border-gray-400 outline-none transition-all duration-300 text-white placeholder-gray-500"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">
                      Project Interest
                    </label>
                    <select className="w-full bg-gray-900/50 border-2 border-gray-600/30 rounded-xl px-4 py-4 focus:border-gray-400 outline-none transition-all duration-300 text-gray-300">
                      <option value="">Select your interest</option>
                      <option value="iot">IoT & Smart Systems</option>
                      <option value="robotics">Robotics & AI</option>
                      <option value="cv">Computer Vision</option>
                      <option value="nlp">Natural Language Processing</option>
                      <option value="hardware">Hardware Development</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm uppercase tracking-wider text-gray-400 mb-3 font-medium">
                      Message
                    </label>
                    <textarea 
                      rows="4"
                      className="w-full bg-gray-900/50 border-2 border-gray-600/30 rounded-xl px-4 py-4 focus:border-gray-400 outline-none transition-all duration-300 resize-none text-white placeholder-gray-500"
                      placeholder="Tell us about your project ideas..."
                    />
                  </div>
                  <button className="w-full bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-bold py-4 px-6 rounded-2xl text-lg transition-all duration-300 flex items-center justify-center space-x-3 border border-gray-500/30">
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <h3 className="text-4xl font-black bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent mb-6">
                AITronics
              </h3>
              <p className="text-gray-300 text-lg mb-8 max-w-md leading-relaxed">
                Empowering the next generation of engineers to build intelligent systems that bridge electronics and artificial intelligence.
              </p>
              {/* Achievement Badges */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center space-x-2 bg-gray-800/30 rounded-xl px-4 py-2 border border-gray-600/30">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">IEEE Certified</span>
                </div>
                <div className="flex items-center space-x-2 bg-gray-800/30 rounded-xl px-4 py-2 border border-gray-600/30">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">5K+ Community</span>
                </div>
                <div className="flex items-center space-x-2 bg-gray-800/30 rounded-xl px-4 py-2 border border-gray-600/30">
                  <Star className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">4.9/5 Rating</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6">Learning Paths</h4>
              <ul className="space-y-4">
                {['AI Fundamentals', 'Electronics Basics', 'IoT Projects', 'Robotics', 'Computer Vision', 'Hardware Design'].map((link) => (
                  <li key={link}>
                    <a 
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center space-x-2"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>{link}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="text-xl font-bold text-white mb-6">Community</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-gray-400">
                  <Github className="w-5 h-5" />
                  <span>Open Source Projects</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Users className="w-5 h-5" />
                  <span>Discord Community</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <BookOpen className="w-5 h-5" />
                  <span>Learning Resources</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400">
                  <Rocket className="w-5 h-5" />
                  <span>Project Showcase</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 pt-8 border-t border-gray-700/30 flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2025 AITronics. All rights reserved. • Empowering Innovation Through Technology
            </div>
            <div className="flex space-x-6 text-sm text-gray-500">
              <a href="#privacy" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#terms" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#code-of-conduct" className="hover:text-white transition-colors duration-300">Code of Conduct</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AITronicsWebsite;