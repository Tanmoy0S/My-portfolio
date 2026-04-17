import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Building, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experience = [
    {
      company: 'Solitaire Infosys',
      position: 'Cyber Security Intern',
      location: 'Remote',
      period: '2024',
      type: 'Internship',
      responsibilities: [
        'Monitored and analyzed security events using SIEM tools; identified anomalies and escalated threats per incident response procedures.',
        'Conducted vulnerability scans across network infrastructure; documented findings and recommended remediations to reduce attack surface.',
        'Assisted in triaging and mitigating security risks; collaborated with senior analysts to refine threat detection strategies.'
      ],
      skills: ['SIEM Tools', 'Vulnerability Assessment', 'Incident Response', 'Network Security']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Work <span className="text-cyan-400">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent transform md:-translate-x-1/2"></div>

            {experience.map((exp, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                <div className="flex items-center mb-4">
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-900 transform md:-translate-x-1/2 z-10"></div>
                </div>

                <Card className="ml-8 md:ml-0 md:w-[calc(50%-2rem)] md:ml-auto bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 group">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                          {exp.position}
                        </h3>
                        <div className="flex items-center gap-2 text-slate-400 mb-2">
                          <Building size={16} />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <Badge className="bg-cyan-400/10 text-cyan-400 border-cyan-400/30 hover:bg-cyan-400/20">
                        {exp.type}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-4">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-400">
                          <span className="text-cyan-400 mt-1.5">▸</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-700">
                      {exp.skills.map((skill, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-slate-700 text-slate-300 text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;