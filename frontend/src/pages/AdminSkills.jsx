import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Save, Plus, X, Edit, Trash2 } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminSkills = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    category_name: '',
    icon: 'Code',
    skills: []
  });
  const [skillInput, setSkillInput] = useState('');

  const iconOptions = ['Shield', 'Code', 'Bot', 'Database', 'Zap', 'Cpu', 'Cloud'];

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await axios.get(`${API}/skills`);
      setSkills(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching skills:', error);
      setIsLoading(false);
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.category_name || formData.skills.length === 0) {
      toast({
        title: "Error",
        description: "Please fill in category name and add at least one skill",
        variant: "destructive"
      });
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API}/skills/${editingId}`, formData);
        toast({ title: "Success!", description: "Skill category updated" });
      } else {
        await axios.post(`${API}/skills`, formData);
        toast({ title: "Success!", description: "Skill category added" });
      }
      
      setFormData({ category_name: '', icon: 'Code', skills: [] });
      setEditingId(null);
      setShowAddForm(false);
      fetchSkills();
    } catch (error) {
      console.error('Error saving skill category:', error);
      toast({
        title: "Error",
        description: "Failed to save skill category",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (skill) => {
    setFormData({
      category_name: skill.category_name,
      icon: skill.icon,
      skills: skill.skills
    });
    setEditingId(skill.id);
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill category?')) {
      try {
        await axios.delete(`${API}/skills/${id}`);
        toast({ title: "Success!", description: "Skill category deleted" });
        fetchSkills();
      } catch (error) {
        console.error('Error deleting skill category:', error);
        toast({
          title: "Error",
          description: "Failed to delete skill category",
          variant: "destructive"
        });
      }
    }
  };

  const handleCancel = () => {
    setFormData({ category_name: '', icon: 'Code', skills: [] });
    setEditingId(null);
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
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
                Manage <span className="text-cyan-400">Technical Skills</span>
              </h1>
            </div>
            {!showAddForm && (
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Category
              </Button>
            )}
          </div>

          {/* Add/Edit Form */}
          {showAddForm && (
            <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
              <h3 className="text-xl font-bold text-white mb-6">
                {editingId ? 'Edit' : 'Add'} Skill Category
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="categoryName" className="text-slate-300 text-lg mb-2">
                        Category Name *
                      </Label>
                      <Input
                        id="categoryName"
                        placeholder="e.g., Cybersecurity"
                        value={formData.category_name}
                        onChange={(e) => setFormData({ ...formData, category_name: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="icon" className="text-slate-300 text-lg mb-2">
                        Icon *
                      </Label>
                      <select
                        id="icon"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-3 py-2"
                        required
                      >
                        {iconOptions.map(icon => (
                          <option key={icon} value={icon}>{icon}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="skills" className="text-slate-300 text-lg mb-2">
                      Skills *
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
                        <Badge key={idx} variant="secondary" className="bg-cyan-400/10 text-cyan-400 pr-1">
                          {skill}
                          <button type="button" onClick={() => handleRemoveSkill(skill)} className="ml-2 hover:text-red-400">
                            <X size={14} />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Save size={20} className="mr-2" />
                    {editingId ? 'Update' : 'Add'} Category
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel} className="border-slate-700 text-slate-300">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Skills List */}
          {isLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill) => (
                <Card key={skill.id} className="bg-slate-800 border-slate-700 p-6 hover:border-cyan-400/50 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{skill.category_name}</h3>
                      <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                        Icon: {skill.icon}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(skill)}
                        className="text-cyan-400 hover:text-cyan-300"
                      >
                        <Edit size={16} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(skill.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((s, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && skills.length === 0 && !showAddForm && (
            <Card className="bg-slate-800 border-slate-700 p-12 text-center">
              <p className="text-slate-400 text-lg mb-4">No skill categories added yet</p>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Your First Category
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminSkills;
