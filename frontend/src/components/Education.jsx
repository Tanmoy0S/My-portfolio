import React from 'react';
import { Card } from './ui/card';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B.E. Computer Science',
      institution: 'Chandigarh University',
      location: 'Gharuan',
      period: '2020 – 2024',
      type: 'Undergraduate',
      description: 'Focused on cybersecurity, software development, and automation technologies.'
    },
    {
      degree: 'Class 12th Boards',
      institution: 'D.A.V Senior Public School',
      location: 'Surajpur',
      period: '2019 – 2020',
      type: 'Secondary',
      description: 'Completed higher secondary education with focus on science and mathematics.'
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              <span className="text-cyan-400">Education</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto"></div>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 group"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-12 h-12 bg-cyan-400/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-400/20 transition-colors">
                          <GraduationCap className="text-cyan-400" size={24} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-slate-300 font-medium">{edu.institution}</p>
                          <p className="text-slate-400 text-sm">{edu.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-2">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar size={16} />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full text-xs font-medium border border-cyan-400/30">
                        <Award size={14} />
                        {edu.type}
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-400 ml-0 md:ml-15">{edu.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;