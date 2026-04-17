import React from 'react';
import { Card } from './ui/card';
import { Trophy, ChefHat, Gamepad2 } from 'lucide-react';

const Hobbies = () => {
  const hobbies = [
    {
      name: 'Football',
      icon: Trophy,
      description: 'Passionate about playing football and following the sport. Team player both on and off the field.',
      color: 'from-green-400/20 to-emerald-500/20',
      iconColor: 'text-green-400',
      bgColor: 'bg-green-400/10',
      hoverBg: 'group-hover:bg-green-400/20'
    },
    {
      name: 'Cooking',
      icon: ChefHat,
      description: 'Love experimenting with recipes and exploring different cuisines. Cooking is my creative outlet.',
      color: 'from-orange-400/20 to-red-500/20',
      iconColor: 'text-orange-400',
      bgColor: 'bg-orange-400/10',
      hoverBg: 'group-hover:bg-orange-400/20'
    },
    {
      name: 'Gaming',
      icon: Gamepad2,
      description: 'Enjoy strategic and competitive gaming. Gaming helps me unwind and sharpen problem-solving skills.',
      color: 'from-purple-400/20 to-pink-500/20',
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      hoverBg: 'group-hover:bg-purple-400/20'
    }
  ];

  return (
    <section id="hobbies" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Beyond <span className="text-cyan-400">Work</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              When I'm not coding or securing systems, here's what keeps me energized
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {hobbies.map((hobby, index) => {
              const Icon = hobby.icon;
              return (
                <Card
                  key={index}
                  className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-cyan-400/10 group overflow-hidden relative"
                >
                  {/* Background gradient effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${hobby.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                  
                  <div className="relative p-8">
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-24 h-24 ${hobby.bgColor} ${hobby.hoverBg} rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                        <Icon className={`${hobby.iconColor} transition-all duration-500 group-hover:scale-125`} size={48} strokeWidth={1.5} />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                        {hobby.name}
                      </h3>
                      
                      <p className="text-slate-400 group-hover:text-slate-300 transition-colors">
                        {hobby.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Additional personal touch */}
          <div className="mt-12 text-center">
            <Card className="bg-slate-800/50 border-slate-700 p-8 max-w-2xl mx-auto">
              <p className="text-slate-400 text-lg leading-relaxed">
                <span className="text-cyan-400 font-semibold">"</span>
                Balancing work and hobbies keeps me creative and motivated. Whether it's on the football field, 
                in the kitchen, or in a virtual world, I believe in giving my best and enjoying the journey.
                <span className="text-cyan-400 font-semibold">"</span>
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;