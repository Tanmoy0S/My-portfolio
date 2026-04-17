import React from 'react';
import { Card } from './ui/card';
import { Shield, Code, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: 'Cybersecurity Analyst',
      description: 'Experienced in penetration testing, vulnerability assessment, and SIEM monitoring'
    },
    {
      icon: Code,
      title: 'Automation Developer',
      description: 'Proficient in UiPath RPA, REFramework, and enterprise automation solutions'
    },
    {
      icon: Zap,
      title: 'Problem Solver',
      description: 'Passionate about reducing security risks and streamlining operations through intelligent automation'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              About <span className="text-cyan-400">Me</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white">
                Computer Science Graduate with a Passion for Security
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                I'm a Computer Science graduate from Chandigarh University with hands-on experience in cybersecurity operations and enterprise automation. My journey in tech has been driven by a passion for identifying vulnerabilities and building intelligent solutions that protect and optimize business operations.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                With certifications as a Cyber Security Analyst and UiPath Automation Developer Professional, I bring a unique combination of security expertise and automation skills. I've successfully reduced security risks through SIEM monitoring, vulnerability assessments, and implemented robust RPA solutions using UiPath's REFramework and DU Framework.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                When I'm not securing systems or building automation workflows, you'll find me exploring new technologies, contributing to open-source projects, or diving deep into the latest cybersecurity trends.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-2xl p-1">
                <div className="w-full h-full bg-slate-800 rounded-2xl overflow-hidden">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_career-canvas-216/artifacts/f0ebt433_Tanmoy_Pic.jpeg" 
                    alt="Tanmoy Sarkar"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="bg-slate-800 border-slate-700 p-6 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10 group"
                >
                  <div className="w-12 h-12 bg-cyan-400/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-400/20 transition-colors">
                    <Icon className="text-cyan-400" size={24} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-slate-400">{item.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;