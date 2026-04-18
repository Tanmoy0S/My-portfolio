import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Save, Plus, Edit, Trash2, GraduationCap } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminEducation = () => {
  const navigate = useNavigate();
  const [education, setEducation] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    location: '',
    period: '',
    type: 'Undergraduate',
    description: ''
  });

  const typeOptions = ['Undergraduate', 'Postgraduate', 'Master', 'PhD', 'Diploma', 'Certificate', 'Secondary'];

  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const response = await axios.get(`${API}/education`);
      setEducation(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching education:', error);
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.degree || !formData.institution || !formData.period) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API}/education/${editingId}`, formData);
        toast({ title: "Success!", description: "Education updated" });
      } else {
        await axios.post(`${API}/education`, formData);
        toast({ title: "Success!", description: "Education added" });
      }
      
      setFormData({
        degree: '',
        institution: '',
        location: '',
        period: '',
        type: 'Undergraduate',
        description: ''
      });
      setEditingId(null);
      setShowAddForm(false);
      fetchEducation();
    } catch (error) {
      console.error('Error saving education:', error);
      toast({
        title: "Error",
        description: "Failed to save education",
        variant: "destructive"
      });
    }
  };

  const handleEdit = (edu) => {
    setFormData({
      degree: edu.degree,
      institution: edu.institution,
      location: edu.location,
      period: edu.period,
      type: edu.type,
      description: edu.description
    });
    setEditingId(edu.id);
    setShowAddForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this education entry?')) {
      try {
        await axios.delete(`${API}/education/${id}`);
        toast({ title: "Success!", description: "Education deleted" });
        fetchEducation();
      } catch (error) {
        console.error('Error deleting education:', error);
        toast({
          title: "Error",
          description: "Failed to delete education",
          variant: "destructive"
        });
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      degree: '',
      institution: '',
      location: '',
      period: '',
      type: 'Undergraduate',
      description: ''
    });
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
                Manage <span className="text-cyan-400">Education</span>
              </h1>
              <p className="text-slate-400 mt-2">Add your degrees, certifications, and academic achievements</p>
            </div>
            {!showAddForm && (
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Education
              </Button>
            )}
          </div>

          {/* Add/Edit Form */}
          {showAddForm && (
            <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
              <h3 className="text-xl font-bold text-white mb-6">
                {editingId ? 'Edit' : 'Add'} Education
              </h3>
              <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="degree" className="text-slate-300 text-lg mb-2">
                        Degree / Qualification *
                      </Label>
                      <Input
                        id="degree"
                        placeholder="e.g., M.Sc. in Cybersecurity"
                        value={formData.degree}
                        onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="type" className="text-slate-300 text-lg mb-2">
                        Type *
                      </Label>
                      <select
                        id="type"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-3 py-2"
                        required
                      >
                        {typeOptions.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="institution" className="text-slate-300 text-lg mb-2">
                        Institution / University *
                      </Label>
                      <Input
                        id="institution"
                        placeholder="e.g., Stanford University"
                        value={formData.institution}
                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="location" className="text-slate-300 text-lg mb-2">
                        Location
                      </Label>
                      <Input
                        id="location"
                        placeholder="e.g., California, USA"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="period" className="text-slate-300 text-lg mb-2">
                      Time Period *
                    </Label>
                    <Input
                      id="period"
                      placeholder="e.g., 2025 – 2027 or Sept 2025 – June 2027"
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-slate-300 text-lg mb-2">
                      Description
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description of your studies, specialization, or achievements..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      rows={4}
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <Button type="submit" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                    <Save size={20} className="mr-2" />
                    {editingId ? 'Update' : 'Add'} Education
                  </Button>
                  <Button type="button" variant="outline" onClick={handleCancel} className="border-slate-700 text-slate-300">
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Education List */}
          {isLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : (
            <div className="space-y-6">
              {education.map((edu) => (
                <Card key={edu.id} className="bg-slate-800 border-slate-700 hover:border-cyan-400/50 transition-all group">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-12 h-12 bg-cyan-400/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-400/20 transition-colors">
                          <GraduationCap className="text-cyan-400" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-slate-300 font-medium">{edu.institution}</p>
                          {edu.location && <p className="text-slate-400 text-sm">{edu.location}</p>}
                        </div>
                      </div>
                      <div className="flex items-start gap-2 ml-4">
                        <Badge className="bg-cyan-400/10 text-cyan-400 border-cyan-400/30">
                          {edu.type}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEdit(edu)}
                          className="text-cyan-400 hover:text-cyan-300"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(edu.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>

                    <div className="ml-0 md:ml-15">
                      <p className="text-slate-400 text-sm mb-3 flex items-center gap-2">
                        <span className="text-cyan-400">📅</span> {edu.period}
                      </p>
                      {edu.description && (
                        <p className="text-slate-400">{edu.description}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {!isLoading && education.length === 0 && !showAddForm && (
            <Card className="bg-slate-800 border-slate-700 p-12 text-center">
              <GraduationCap size={48} className="text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 text-lg mb-4">No education entries added yet</p>
              <Button
                onClick={() => setShowAddForm(true)}
                className="bg-cyan-500 hover:bg-cyan-600 text-white"
              >
                <Plus size={20} className="mr-2" />
                Add Your First Education
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEducation;
