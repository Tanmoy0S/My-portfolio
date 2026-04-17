import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: 'The Evolution of Cybersecurity in 2024',
      excerpt: 'Exploring the latest trends in cybersecurity, from AI-powered threat detection to zero-trust architecture implementation in enterprise environments.',
      category: 'Cybersecurity',
      date: '2024-03-15',
      readTime: '5 min read',
      tags: ['Security', 'AI', 'Zero Trust']
    },
    {
      id: 2,
      title: 'Building Scalable RPA Solutions with UiPath',
      excerpt: 'A deep dive into best practices for creating enterprise-grade automation workflows using UiPath REFramework and Orchestrator.',
      category: 'Automation',
      date: '2024-02-28',
      readTime: '7 min read',
      tags: ['RPA', 'UiPath', 'Automation']
    },
    {
      id: 3,
      title: 'My Journey from Student to Cyber Security Analyst',
      excerpt: 'Lessons learned, challenges faced, and advice for aspiring cybersecurity professionals starting their career journey.',
      category: 'Career',
      date: '2024-01-20',
      readTime: '6 min read',
      tags: ['Career', 'Learning', 'Tips']
    }
  ];

  const categories = ['all', 'Cybersecurity', 'Automation', 'Career'];

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const getCategoryColor = (category) => {
    const colors = {
      Cybersecurity: 'bg-red-400/10 text-red-400 border-red-400/30',
      Automation: 'bg-blue-400/10 text-blue-400 border-blue-400/30',
      Career: 'bg-green-400/10 text-green-400 border-green-400/30'
    };
    return colors[category] || 'bg-gray-400/10 text-gray-400 border-gray-400/30';
  };

  return (
    <section id="blog" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Blog & <span className="text-cyan-400">Insights</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Sharing my thoughts on cybersecurity, automation, and tech career development
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <div className="flex items-center gap-2 text-slate-400">
              <BookOpen size={18} />
              <span className="font-medium">Categories:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-cyan-400'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <Card
                key={post.id}
                className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-400/10 group overflow-hidden flex flex-col"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className={`${getCategoryColor(post.category)} text-xs`}>
                      {post.category}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-slate-400 mb-4 flex-1 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{new Date(post.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-slate-700 text-slate-300 text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group/btn mt-auto">
                    <span className="font-medium">Read More</span>
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <BookOpen size={48} className="text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg">No blog posts found in this category.</p>
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <Card className="bg-gradient-to-br from-cyan-400/10 to-blue-500/10 border-cyan-400/30 p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-3">Want to stay updated?</h3>
              <p className="text-slate-400 mb-6">
                Follow me on LinkedIn and GitHub to get notified when I publish new articles and insights.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/tanmoy-sarkar-65a7162aa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  Follow on LinkedIn
                </a>
                <a
                  href="https://github.com/Tanmoy0S?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  View on GitHub
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
