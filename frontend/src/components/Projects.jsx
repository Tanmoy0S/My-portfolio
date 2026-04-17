import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Github, ExternalLink, Filter } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: 'Vulnerability Scanner',
      category: 'cybersecurity',
      description: 'Multi-threaded port scanner (ports 1–1024, 100 concurrent workers) with automated service identification and CVE database matching for HTTP/SSH.',
      technologies: ['Python', 'Socket', 'ThreadPoolExecutor', 'CVE Database'],
      github: 'https://github.com/Tanmoy0S',
      highlights: ['100 Concurrent Workers', 'Automated CVE Matching', 'Service Identification']
    },
    {
      title: 'Credit Card Fraud Detection',
      category: 'ml',
      description: 'ML pipeline using logistic regression and anomaly detection; improved fraud detection accuracy from 55% to 91% via cross-validation.',
      technologies: ['Python', 'Logistic Regression', 'Cross-Validation', 'Scikit-learn'],
      github: 'https://github.com/Tanmoy0S',
      highlights: ['91% Accuracy', 'Cross-Validation', 'Anomaly Detection']
    },
    {
      title: 'State Machine for Payments',
      category: 'rpa',
      description: 'State Machine payment workflow covering validation, processing, and exception handling with logging and retry mechanisms.',
      technologies: ['UiPath', 'REFramework', 'State Machine'],
      highlights: ['Exception Handling', 'Retry Mechanisms', 'Logging']
    },
    {
      title: 'New Hiring Automation',
      category: 'rpa',
      description: 'Automated end-to-end hiring workflow in UiPath — extracted candidate data from Excel, applied selection criteria, and generated shortlist reports.',
      technologies: ['UiPath', 'Excel Automation', 'Data Processing'],
      highlights: ['End-to-End Automation', 'Selection Criteria', 'Report Generation']
    },
    {
      title: 'Vendor Yearly Report Generator',
      category: 'rpa',
      description: 'Automated yearly vendor report generation system using UiPath REFramework, processing vendor data from multiple sources into structured Excel reports.',
      technologies: ['UiPath', 'REFramework', 'Orchestrator', 'Excel Automation'],
      highlights: ['Queue Management', 'Multi-Source Processing', 'Orchestrator Integration']
    },
    {
      title: 'ChatVerse — LAN Group Chat',
      category: 'development',
      description: 'Full-stack LAN-based real-time group chat application enabling seamless communication across local network devices with Python socket-based backend.',
      technologies: ['Python', 'Socket Programming', 'Networking', 'Full Stack'],
      github: 'https://github.com/Tanmoy0S',
      highlights: ['Real-time Communication', 'Socket-based', 'Group Chat']
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'cybersecurity', label: 'Cybersecurity' },
    { id: 'rpa', label: 'RPA Automation' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'development', label: 'Development' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const getCategoryColor = (category) => {
    const colors = {
      cybersecurity: 'bg-red-400/10 text-red-400 border-red-400/30',
      rpa: 'bg-blue-400/10 text-blue-400 border-blue-400/30',
      ml: 'bg-green-400/10 text-green-400 border-green-400/30',
      development: 'bg-purple-400/10 text-purple-400 border-purple-400/30'
    };
    return colors[category] || 'bg-gray-400/10 text-gray-400 border-gray-400/30';
  };

  return (
    <section id="projects" className="py-20 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Featured <span className="text-cyan-400">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              A showcase of my work in cybersecurity, automation, and software development
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <div className="flex items-center gap-2 text-slate-400">
              <Filter size={18} />
              <span className="font-medium">Filter:</span>
            </div>
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                variant={activeFilter === filter.id ? 'default' : 'outline'}
                className={`${
                  activeFilter === filter.id
                    ? 'bg-cyan-500 hover:bg-cyan-600 text-white'
                    : 'border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400'
                } transition-all duration-300`}
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10 group overflow-hidden flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={`${getCategoryColor(project.category)} text-xs`}>
                      {project.category.toUpperCase()}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 mb-4 flex-1">{project.description}</p>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-slate-700 text-slate-300 text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-700">
                      <p className="text-xs text-slate-500 mb-2">Key Highlights:</p>
                      <ul className="space-y-1">
                        {project.highlights.map((highlight, idx) => (
                          <li key={idx} className="text-sm text-slate-400 flex items-start gap-2">
                            <span className="text-cyan-400 mt-0.5">•</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.github && (
                      <div className="flex gap-2 pt-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400 transition-all duration-300"
                          >
                            <Github size={16} className="mr-2" />
                            View Code
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;