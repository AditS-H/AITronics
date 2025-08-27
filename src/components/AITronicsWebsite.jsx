import React, { useState, useEffect } from 'react';
import { ChevronRight, Cpu, Brain, Zap, Users, BookOpen, Rocket, Github, Play, ArrowRight, Menu, X } from 'lucide-react';

const AITronicsWebsite= () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroVariants = [
    { title: "Neural Networks", desc: "Build intelligent systems", icon: <Brain className="w-6 h-6" /> },
    { title: "IoT Devices", desc: "Connect the physical world", icon: <Cpu className="w-6 h-6" /> },
    { title: "Edge Computing", desc: "AI at the edge", icon: <Zap className="w-6 h-6" /> }
  ];

  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroVariants.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const projects = [
    {
      title: "Smart Home Automation",
      category: "IoT + ML",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center",
      difficulty: "Advanced",
      duration: "4 weeks"
    },
    {
      title: "Computer Vision Robot",
      category: "CV + Robotics",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop&crop=center",
      difficulty: "Expert",
      duration: "6 weeks"
    },
    {
      title: "Voice Assistant Device",
      category: "NLP + Hardware",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&h=400&fit=crop&crop=center",
      difficulty: "Intermediate",
      duration: "3 weeks"
    }
  ];

  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Interactive Learning",
      desc: "Hands-on tutorials combining theory with practical implementation"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community Driven",
      desc: "Connect with fellow students and industry professionals"
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Project Accelerator",
      desc: "From concept to prototype with our guided project framework"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-black/80 backdrop-blur-xl border-b border-gray-800' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">AITRONICS</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Learn</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Projects</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Community</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Resources</a>
              <button className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
                Get Started
              </button>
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
          <div className="md:hidden absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-gray-800">
            <div className="px-4 py-6 space-y-4">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Learn</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Projects</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Community</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Resources</a>
              <button className="w-full bg-white text-black py-3 rounded-full hover:bg-gray-200 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_70%)]" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              <div className="w-1 h-1 bg-blue-400 rounded-full" />
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="mb-6 inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full px-6 py-2 border border-blue-500/30">
            {heroVariants[currentHero].icon}
            <span className="text-sm font-medium">{heroVariants[currentHero].title}</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            AITRONICS
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            {heroVariants[currentHero].desc}
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Where electronics meets artificial intelligence. Build the future, one circuit at a time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="group bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center space-x-2">
              <span>Start Learning</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group flex items-center space-x-2 text-white border border-gray-600 px-8 py-4 rounded-full text-lg font-semibold hover:border-white transition-colors">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-600 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Built for Innovation
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to bridge the gap between electronics and AI, designed for the next generation of engineers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
                Featured Projects
              </h2>
              <p className="text-xl text-gray-400">
                Real-world applications that inspire and educate
              </p>
            </div>
            <button className="hidden sm:flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors">
              <span>View All</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="group cursor-pointer bg-gray-800/30 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white">
                    {project.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full px-3 py-1 text-sm font-medium text-white">
                    {project.difficulty}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{project.duration}</span>
                    <div className="flex items-center space-x-1">
                      <Github className="w-4 h-4" />
                      <span>Open Source</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-6xl font-bold mb-6 text-white">
            Ready to Build the Future?
          </h2>
          <p className="text-xl text-gray-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join thousands of students already creating intelligent electronic systems. Your journey into AI-powered hardware starts here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="group bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 flex items-center space-x-2 shadow-lg">
              <span>Join AITRONICS</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center space-x-2 text-white border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:border-white transition-colors backdrop-blur-sm">
              <span>Download Resources</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">AITRONICS</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Empowering the next generation of engineers to build intelligent electronic systems through hands-on learning and community collaboration.
              </p>
              <div className="flex space-x-6">
                <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <Github className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Learn</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Tutorials</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Video Courses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Certification</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Community</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Forums</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-gray-500 text-sm">
              © 2025 AITRONICS. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-500 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AITronicsWebsite;