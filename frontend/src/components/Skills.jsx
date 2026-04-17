import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Shield, Database, Bot, Code } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      id: 'cybersecurity',
      label: 'Cybersecurity',
      icon: Shield,
      color: 'cyan',
      skills: [
        'Penetration Testing',
        'Vulnerability Assessment',
        'Web & Network Security',
        'SIEM Tools',
        'CVE Analysis',
        'Risk Mitigation',
        'Incident Response'
      ]
    },
    {
      id: 'programming',
      label: 'Programming & Database',
      icon: Code,
      color: 'blue',
      skills: ['Python', 'SQL', 'Socket Programming', 'Full Stack Development']
    },
    {
      id: 'rpa',
      label: 'RPA & Automation',
      icon: Bot,
      color: 'teal',
      skills: [
        'UiPath Studio',
        'Orchestrator',
        'REFramework',
        'DU Framework',
        'Excel Automation',
        'Email Automation',
        'Web Automation'
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Technical <span className="text-cyan-400">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              A comprehensive toolkit spanning cybersecurity, automation, and development
            </p>
          </div>

          <Tabs defaultValue="cybersecurity" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12 bg-slate-800 p-1 rounded-lg">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="data-[state=active]:bg-cyan-500 data-[state=active]:text-white transition-all duration-300 rounded-md"
                  >
                    <Icon size={18} className="mr-2" />
                    <span className="hidden sm:inline">{category.label}</span>
                    <span className="sm:hidden">{category.label.split(' ')[0]}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {skillCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-6">
                <Card className="bg-slate-800 border-slate-700 p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-cyan-400/10 rounded-lg flex items-center justify-center">
                      <category.icon className="text-cyan-400" size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{category.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-slate-700 hover:bg-cyan-400/20 hover:text-cyan-400 text-slate-300 px-4 py-2 text-sm font-medium border border-slate-600 hover:border-cyan-400/50 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>

          {/* All Skills Overview */}
          <div className="mt-12">
            <Card className="bg-slate-800/50 border-slate-700 p-8">
              <h3 className="text-xl font-bold text-white mb-6 text-center">
                All Skills at a Glance
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skillCategories.flatMap((category) =>
                  category.skills.map((skill, index) => (
                    <Badge
                      key={`${category.id}-${index}`}
                      variant="outline"
                      className="border-cyan-400/30 text-slate-300 hover:bg-cyan-400/10 hover:text-cyan-400 px-3 py-1 text-sm transition-all duration-300"
                    >
                      {skill}
                    </Badge>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;