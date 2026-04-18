import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { 
  ArrowLeft, 
  FileText, 
  Briefcase, 
  FolderKanban, 
  User,
  PlusCircle,
  GraduationCap
} from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  const adminSections = [
    {
      icon: FileText,
      title: 'Blog Posts',
      description: 'Create, edit, and manage your blog posts',
      color: 'cyan',
      action: () => navigate('/blog/admin'),
      buttonText: 'Manage Blog'
    },
    {
      icon: FolderKanban,
      title: 'Projects',
      description: 'Add new projects or update existing ones',
      color: 'blue',
      action: () => navigate('/admin/projects'),
      buttonText: 'Manage Projects'
    },
    {
      icon: Briefcase,
      title: 'Work Experience',
      description: 'Add or update your work experience',
      color: 'green',
      action: () => navigate('/admin/experience'),
      buttonText: 'Manage Experience'
    },
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Add degrees, certifications, and academic achievements',
      color: 'purple',
      action: () => navigate('/admin/education'),
      buttonText: 'Manage Education'
    },
    {
      icon: User,
      title: 'Profile & About Me',
      description: 'Update profile picture and about me content',
      color: 'cyan',
      action: () => navigate('/admin/profile'),
      buttonText: 'Update Profile'
    },
    {
      icon: PlusCircle,
      title: 'Technical Skills',
      description: 'Add, edit, or remove your technical skills',
      color: 'blue',
      action: () => navigate('/admin/skills'),
      buttonText: 'Manage Skills'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      cyan: 'bg-cyan-400/10 text-cyan-400 hover:bg-cyan-400/20',
      blue: 'bg-blue-400/10 text-blue-400 hover:bg-blue-400/20',
      green: 'bg-green-400/10 text-green-400 hover:bg-green-400/20',
      purple: 'bg-purple-400/10 text-purple-400 hover:bg-purple-400/20'
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="mb-6 text-slate-400 hover:text-cyan-400"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Portfolio
            </Button>
            
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Admin <span className="text-cyan-400">Dashboard</span>
            </h1>
            <p className="text-slate-400 text-lg">
              Manage your portfolio content from one place
            </p>
          </div>

          {/* Admin Sections Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminSections.map((section, index) => {
              const Icon = section.icon;
              return (
                <Card
                  key={index}
                  className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all duration-300 group"
                >
                  <div className="p-8">
                    <div className={`w-16 h-16 ${getColorClasses(section.color)} rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110`}>
                      <Icon size={32} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {section.title}
                    </h3>
                    
                    <p className="text-slate-400 mb-6">
                      {section.description}
                    </p>
                    
                    <Button
                      onClick={section.action}
                      className="bg-cyan-500 hover:bg-cyan-600 text-white w-full"
                    >
                      <PlusCircle size={18} className="mr-2" />
                      {section.buttonText}
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Quick Stats */}
          <Card className="bg-slate-800 border-slate-700 p-8 mt-8">
            <h3 className="text-xl font-bold text-white mb-6">Quick Access</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button
                onClick={() => navigate('/blog/admin')}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400"
              >
                <FileText size={18} className="mr-2" />
                New Post
              </Button>
              <Button
                onClick={() => navigate('/admin/projects')}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400"
              >
                <FolderKanban size={18} className="mr-2" />
                New Project
              </Button>
              <Button
                onClick={() => navigate('/admin/experience')}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400"
              >
                <Briefcase size={18} className="mr-2" />
                New Experience
              </Button>
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:text-cyan-400 hover:border-cyan-400"
              >
                View Portfolio
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
