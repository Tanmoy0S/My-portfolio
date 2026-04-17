import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Save, X, Plus } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminProjects = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'cybersecurity',
    description: '',
    technologies: [],
    github: '',
    live_url: '',
    highlights: []
  });
  const [techInput, setTechInput] = useState('');
  const [highlightInput, setHighlightInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['cybersecurity', 'rpa', 'ml', 'development'];

  const handleAddTech = () => {
    if (techInput.trim() && !formData.technologies.includes(techInput.trim())) {
      setFormData({ ...formData, technologies: [...formData.technologies, techInput.trim()] });
      setTechInput('');
    }
  };

  const handleAddHighlight = () => {
    if (highlightInput.trim() && !formData.highlights.includes(highlightInput.trim())) {
      setFormData({ ...formData, highlights: [...formData.highlights, highlightInput.trim()] });
      setHighlightInput('');
    }
  };

  const handleRemoveTech = (tech) => {
    setFormData({ ...formData, technologies: formData.technologies.filter(t => t !== tech) });
  };

  const handleRemoveHighlight = (highlight) => {
    setFormData({ ...formData, highlights: formData.highlights.filter(h => h !== highlight) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || formData.technologies.length === 0) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/projects`, formData);
      
      toast({
        title: "Success!",
        description: "Project added successfully",
      });
      
      setFormData({
        title: '',
        category: 'cybersecurity',
        description: '',
        technologies: [],
        github: '',
        live_url: '',
        highlights: []
      });
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error creating project:', error);
      toast({
        title: "Error",
        description: "Failed to add project",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Button
                variant="ghost"
                onClick={() => navigate('/admin')}
                className="mb-4 text-slate-400 hover:text-cyan-400"
              >
                <ArrowLeft size={20} className="mr-2" />
                Back to Dashboard
              </Button>
              <h1 className="text-4xl font-bold text-white">
                Add New <span className="text-cyan-400">Project</span>
              </h1>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="title" className="text-slate-300 text-lg mb-2">
                    Project Title *
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter project title..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category" className="text-slate-300 text-lg mb-2">
                    Category *
                  </Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-3 py-2"
                    required
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat.toUpperCase()}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="description" className="text-slate-300 text-lg mb-2">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white"
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="technologies" className="text-slate-300 text-lg mb-2">
                    Technologies *
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      id="technologies"
                      placeholder="Add a technology..."
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech())}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                    />
                    <Button type="button" onClick={handleAddTech} className="bg-slate-700 hover:bg-slate-600">
                      <Plus size={18} />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-cyan-400/10 text-cyan-400 pr-1">
                        {tech}
                        <button type="button" onClick={() => handleRemoveTech(tech)} className="ml-2 hover:text-red-400">
                          <X size={14} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="highlights" className="text-slate-300 text-lg mb-2">
                    Key Highlights
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      id="highlights"
                      placeholder="Add a highlight..."
                      value={highlightInput}
                      onChange={(e) => setHighlightInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddHighlight())}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                    />
                    <Button type="button" onClick={handleAddHighlight} className="bg-slate-700 hover:bg-slate-600">
                      <Plus size={18} />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-900 p-2 rounded">
                        <span className="text-slate-300 flex-1">{highlight}</span>
                        <button type="button" onClick={() => handleRemoveHighlight(highlight)} className="text-red-400 hover:text-red-300">
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="github" className="text-slate-300 text-lg mb-2">
                    GitHub URL (Optional)
                  </Label>
                  <Input
                    id="github"
                    placeholder="https://github.com/..."
                    value={formData.github}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="live_url" className="text-slate-300 text-lg mb-2">
                    Live URL (Optional)
                  </Label>
                  <Input
                    id="live_url"
                    placeholder="https://..."
                    value={formData.live_url}
                    onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>
              </div>
            </Card>

            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg"
              >
                <Save size={20} className="mr-2" />
                {isSubmitting ? 'Adding...' : 'Add Project'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin')}
                className="border-slate-700 text-slate-300 px-8 py-6 text-lg"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminProjects;