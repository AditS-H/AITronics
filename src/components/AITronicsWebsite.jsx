import React, { useState, useEffect } from 'react';
import { ChevronRight, Cpu, Brain, Zap, Users, BookOpen, Rocket, Github, Play, ArrowRight, Menu, X, Award, Coffee } from 'lucide-react';

const AITronicsWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { number: "1000+", label: "Students" },
    { number: "50+", label: "Projects" },
    { number: "15+", label: "Awards" },
  ];

  const projects = [
    {
      title: "Smart Home Automation",
      category: "IoT + ML",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center",
      year: "2025"
    },
    {
      title: "Computer Vision Robot",
      category: "CV + Robotics", 
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&crop=center",
      year: "2024"
    },
    {
      title: "Voice Assistant Device",
      category: "NLP + Hardware",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&h=400&fit=crop&crop=center", 
      year: "2024"
    },
    {
      title: "Neural Network Chip",
      category: "Hardware + AI",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop&crop=center",
      year: "2025"
    },
    {
      title: "Autonomous Drone",
      category: "Robotics + ML",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop&crop=center",
      year: "2024"
    },
    {
      title: "Smart Wearable",
      category: "IoT + Health",
      image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600&h=400&fit=crop&crop=center",
      year: "2025"
    }
  ];

  const services = [
    { title: "Interactive Learning", desc: "Hands-on tutorials combining theory with practical implementation" },
    { title: "Project Mentorship", desc: "One-on-one guidance from industry experts" },
    { title: "Hardware Kits", desc: "Curated components for every project" },
    { title: "Community Support", desc: "Active forums and peer collaboration" }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 50 ? 'bg-black/90 backdrop-blur-xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-1">
              <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-sm">i</span>
              </div>
              <div className="w-8 h-8 bg-gray-800 rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-sm">A</span>
              </div>
              <div className="w-8 h-8 bg-gray-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-sm">D</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-12">
              <a href="#home" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Home</a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">About</a>
              <a href="#blog" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Blog</a>
              <a href="#services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Services</a>
              <a href="#works" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Works</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Contact</a>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-xl">
            <div className="px-6 py-8 space-y-6">
              <a href="#home" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Home</a>
              <a href="#about" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">About</a>
              <a href="#blog" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Blog</a>
              <a href="#services" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Services</a>
              <a href="#works" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Works</a>
              <a href="#contact" className="block text-gray-400 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 lg:px-12 relative bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>
        
        {/* Geometric Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-gray-800 rounded-full opacity-20"></div>
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 border border-gray-700 rounded-full opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <div className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-[0.3em]">
              WELCOME
            </div>
            <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-black mb-6 tracking-tighter leading-none">
              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                AITRONICS
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed mt-8">
              Where electronics meets artificial intelligence. Building intelligent systems that shape tomorrow.
            </p>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
            <div className="w-12 h-12 border border-gray-600 rounded-full flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-gray-400 transform rotate-90" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 lg:px-12 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tight text-white">
                ABOUT
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  AITRONICS bridges the gap between traditional electronics and cutting-edge artificial intelligence, 
                  empowering the next generation of engineers to create intelligent systems.
                </p>
                <p>
                  Through hands-on learning, community collaboration, and real-world projects, we're building 
                  the foundation for tomorrow's technology leaders.
                </p>
                <p>
                  Our innovative approach combines theoretical knowledge with practical application, 
                  ensuring our students are ready for the challenges of the AI-driven future.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-12 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-4xl md:text-5xl font-black mb-2 text-white">{stat.number}</div>
                    <div className="text-sm uppercase tracking-wider text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop&crop=center"
                alt="AI Electronics"
                className="w-full h-[500px] object-cover relative z-10 filter grayscale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-32 px-6 lg:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tight text-white">
              WORKS
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of innovative projects that showcase the intersection of AI and electronics.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group cursor-pointer bg-gray-900 hover:bg-gray-800 transition-all duration-500"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-all duration-500"></div>
                  <div className="absolute top-4 right-4 text-sm font-medium text-white bg-black/70 px-3 py-1">
                    {project.year}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-gray-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm uppercase tracking-wider text-gray-500">
                    {project.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 lg:px-12 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tight text-white">
                SERVICES
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Comprehensive learning experiences designed to bridge theory and practice 
                in AI-powered electronics.
              </p>
            </div>
            <div className="space-y-8">
              {services.map((service, index) => (
                <div key={index} className="border-b border-gray-700 pb-8 hover:border-gray-500 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                    <div className="text-sm text-gray-500">0{index + 1}</div>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 lg:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tight text-white">
              CONTACT
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Ready to start your journey in AI-powered electronics? Let's connect and build the future together.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <div className="space-y-8">
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-500 mb-3">Email</div>
                  <a href="mailto:hello@aitronics.com" className="text-2xl font-bold hover:text-gray-300 transition-colors">
                    hello@aitronics.com
                  </a>
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-500 mb-3">Phone</div>
                  <a href="tel:+1234567890" className="text-2xl font-bold hover:text-gray-300 transition-colors">
                    +1 (234) 567-890
                  </a>
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-500 mb-3">Follow</div>
                  <div className="flex space-x-6">
                    <a href="#" className="text-lg hover:text-gray-300 transition-colors">GitHub</a>
                    <a href="#" className="text-lg hover:text-gray-300 transition-colors">Discord</a>
                    <a href="#" className="text-lg hover:text-gray-300 transition-colors">Twitter</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-900 p-8">
              <div className="space-y-8">
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                    Name
                  </div>
                  <input 
                    type="text"
                    className="w-full bg-transparent border-b border-gray-700 pb-3 focus:border-white outline-none transition-colors text-white"
                  />
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                    Email
                  </div>
                  <input 
                    type="email"
                    className="w-full bg-transparent border-b border-gray-700 pb-3 focus:border-white outline-none transition-colors text-white"
                  />
                </div>
                <div>
                  <div className="text-sm uppercase tracking-wider text-gray-400 mb-3">
                    Message
                  </div>
                  <textarea 
                    rows="4"
                    className="w-full bg-transparent border-b border-gray-700 pb-3 focus:border-white outline-none transition-colors resize-none text-white"
                  />
                </div>
                <button className="group flex items-center space-x-3 text-sm uppercase tracking-wider hover:text-gray-300 transition-colors mt-8">
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-500">
              © 2025 AITRONICS. All Rights Reserved.
            </div>
            <div className="flex items-center space-x-8 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <div className="text-xs text-gray-600">
                Powered by Innovation
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AITronicsWebsite;