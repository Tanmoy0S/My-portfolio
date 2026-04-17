import React from 'react';
import { Button } from './ui/button';
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 animate-in fade-in slide-in-from-bottom duration-700">
            <span className="inline-block px-4 py-2 bg-cyan-400/10 text-cyan-400 rounded-full text-sm font-medium border border-cyan-400/20">
              Welcome to my portfolio
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.1s' }}>
            <span className="text-white">Tanmoy</span>{' '}
            <span className="text-cyan-400">Sarkar</span>
          </h1>

          <div className="text-xl sm:text-2xl text-slate-400 mb-4 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.2s' }}>
            <p className="font-semibold">Cyber Security Analyst | RPA Automation Developer</p>
          </div>

          <p className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.3s' }}>
            Computer Science graduate specializing in cybersecurity operations, penetration testing, and enterprise RPA automation. Passionate about building secure, automated solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.4s' }}>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 group"
            >
              Get In Touch
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button
              onClick={() => scrollToSection('projects')}
              variant="outline"
              size="lg"
              className="border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 px-8 py-6 text-lg rounded-lg transition-all duration-300"
            >
              View My Work
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.5s' }}>
            <a
              href="https://github.com/Tanmoy0S?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:text-cyan-400 group"
            >
              <Github size={24} className="group-hover:rotate-12 transition-transform" />
            </a>
            <a
              href="https://www.linkedin.com/in/tanmoy-sarkar-65a7162aa/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:text-cyan-400 group"
            >
              <Linkedin size={24} className="group-hover:rotate-12 transition-transform" />
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110 hover:text-cyan-400 group"
            >
              <Mail size={24} className="group-hover:rotate-12 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-cyan-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;