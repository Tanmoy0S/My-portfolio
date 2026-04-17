import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Award, CheckCircle, Shield, Bot } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Cyber Security Analyst',
      icon: Shield,
      issuer: 'Professional Certification',
      color: 'cyan',
      skills: [
        'Core cybersecurity principles',
        'Threat intelligence',
        'Risk management',
        'Defense strategies',
        'Security monitoring',
        'Incident response'
      ],
      description: 'Demonstrated comprehensive knowledge of cybersecurity operations, threat intelligence, and effective security strategy development aligned with industry standards.'
    },
    {
      title: 'UiPath Automation Developer Professional',
      icon: Bot,
      issuer: 'UiPath',
      color: 'blue',
      skills: [
        'REFramework',
        'DU Framework',
        'Orchestrator (Queues, Assets, Triggers)',
        'Exception handling',
        'Web Automation',
        'Excel Automation',
        'Email Automation',
        'PDF processing'
      ],
      description: 'Mastered enterprise-grade RPA development with UiPath, including advanced frameworks and orchestration for building scalable automation solutions.'
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              <span className="text-cyan-400">Certifications</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Professional certifications validating expertise in cybersecurity and automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card
                  key={index}
                  className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10 group"
                >
                  <div className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-16 h-16 bg-${cert.color}-400/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-${cert.color}-400/20 transition-colors`}>
                        <Icon className={`text-${cert.color}-400`} size={32} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start gap-2 mb-1">
                          <Award className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                          <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                            {cert.title}
                          </h3>
                        </div>
                        <p className="text-slate-400 text-sm">{cert.issuer}</p>
                      </div>
                    </div>

                    <p className="text-slate-400 mb-6">{cert.description}</p>

                    <div className="space-y-3">
                      <p className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                        <CheckCircle size={16} className="text-cyan-400" />
                        Key Competencies:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill, idx) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="bg-slate-700 text-slate-300 text-xs hover:bg-cyan-400/20 hover:text-cyan-400 transition-all duration-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;