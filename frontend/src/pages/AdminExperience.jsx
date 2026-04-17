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

const AdminExperience = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    period: '',
    type: 'Full-time',
    responsibilities: [],
    skills: []
  });
  const [responsibilityInput, setResponsibilityInput] = useState('');
  const [skillInput, setSkillInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const types = ['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance'];

  const handleAddResponsibility = () => {
    if (responsibilityInput.trim()) {
      setFormData({ ...formData, responsibilities: [...formData.responsibilities, responsibilityInput.trim()] });
      setResponsibilityInput('');
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handleRemoveResponsibility = (index) => {
    setFormData({ ...formData, responsibilities: formData.responsibilities.filter((_, i) => i !== index) });
  };

  const handleRemoveSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.company || !formData.position || !formData.period) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(`${API}/experience`, formData);
      
      toast({
        title: "Success!",
        description: "Work experience added successfully",
      });
      
      setFormData({
        company: '',
        position: '',
        location: '',
        period: '',
        type: 'Full-time',
        responsibilities: [],
        skills: []
      });
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error creating experience:', error);
      toast({
        title: "Error",
        description: "Failed to add experience",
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
                Add Work <span className="text-cyan-400">Experience</span>
              </h1>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="company" className="text-slate-300 text-lg mb-2">
                      Company Name *
                    </Label>
                    <Input
                      id="company"
                      placeholder="Company name..."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="position" className="text-slate-300 text-lg mb-2">
                      Position *
                    </Label>
                    <Input
                      id="position"
                      placeholder="Job title..."
                      value={formData.position}
                      onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="location" className="text-slate-300 text-lg mb-2">
                      Location
                    </Label>
                    <Input
                      id="location"
                      placeholder="City, Country or Remote"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="period" className="text-slate-300 text-lg mb-2">
                      Time Period *
                    </Label>
                    <Input
                      id="period"
                      placeholder="e.g., 2024 or Jan 2024 - Present"
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="type" className="text-slate-300 text-lg mb-2">
                    Employment Type *
                  </Label>
                  <select
                    id="type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-3 py-2"
                    required
                  >
                    {types.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="responsibilities" className="text-slate-300 text-lg mb-2">
                    Responsibilities
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Textarea
                      id="responsibilities"
                      placeholder="Add a responsibility..."
                      value={responsibilityInput}
                      onChange={(e) => setResponsibilityInput(e.target.value)}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                      rows={2}
                    />
                    <Button type="button" onClick={handleAddResponsibility} className="bg-slate-700 hover:bg-slate-600">
                      <Plus size={18} />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {formData.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-slate-900 p-3 rounded">
                        <span className="text-cyan-400 mt-1">▸</span>
                        <span className="text-slate-300 flex-1">{resp}</span>
                        <button type="button" onClick={() => handleRemoveResponsibility(idx)} className="text-red-400 hover:text-red-300">
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="skills" className="text-slate-300 text-lg mb-2">
                    Skills & Technologies
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      id="skills"
                      placeholder="Add a skill..."
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                    />
                    <Button type="button" onClick={handleAddSkill} className="bg-slate-700 hover:bg-slate-600">
                      <Plus size={18} />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-slate-700 text-slate-300 pr-1">
                        {skill}
                        <button type="button" onClick={() => handleRemoveSkill(skill)} className="ml-2 hover:text-red-400">
                          <X size={14} />
                        </button>
                      </Badge>
                    ))}
                  </div>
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
                {isSubmitting ? 'Adding...' : 'Add Experience'}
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

export default AdminExperience;