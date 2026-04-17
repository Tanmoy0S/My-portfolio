import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Save, Eye, X } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BlogAdmin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Cybersecurity',
    tags: [],
    published: true
  });
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = ['Cybersecurity', 'Automation', 'Career', 'Tech', 'Football', 'Cooking', 'Gaming'];

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()]
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content || !formData.excerpt) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/blog/posts`, formData);
      
      toast({
        title: "Success!",
        description: "Blog post published successfully",
      });
      
      // Reset form
      setFormData({
        title: '',
        excerpt: '',
        content: '',
        category: 'Cybersecurity',
        tags: [],
        published: true
      });
      
      // Optionally navigate to the new post
      setTimeout(() => {
        navigate(`/blog/${response.data.id}`);
      }, 1500);
      
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: "Error",
        description: "Failed to publish blog post",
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
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="mb-4 text-slate-400 hover:text-cyan-400"
              >
                <ArrowLeft size={20} className="mr-2" />
                Back to Portfolio
              </Button>
              <h1 className="text-4xl font-bold text-white">
                Create New <span className="text-cyan-400">Blog Post</span>
              </h1>
              <p className="text-slate-400 mt-2">Share your thoughts with the world</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
              <div className="space-y-6">
                {/* Title */}
                <div>
                  <Label htmlFor="title" className="text-slate-300 text-lg mb-2">
                    Title *
                  </Label>
                  <Input
                    id="title"
                    placeholder="Enter your blog post title..."
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white text-lg"
                    required
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <Label htmlFor="excerpt" className="text-slate-300 text-lg mb-2">
                    Excerpt *
                  </Label>
                  <Textarea
                    id="excerpt"
                    placeholder="Write a brief summary (150-200 characters)..."
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white"
                    rows={3}
                    required
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    {formData.excerpt.length} characters
                  </p>
                </div>

                {/* Category */}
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
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Tags */}
                <div>
                  <Label htmlFor="tags" className="text-slate-300 text-lg mb-2">
                    Tags
                  </Label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      id="tags"
                      placeholder="Add a tag..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="bg-slate-900 border-slate-700 text-white flex-1"
                    />
                    <Button
                      type="button"
                      onClick={handleAddTag}
                      className="bg-slate-700 hover:bg-slate-600"
                    >
                      Add Tag
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-cyan-400/10 text-cyan-400 border-cyan-400/30 pr-1"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="ml-2 hover:text-red-400"
                        >
                          <X size={14} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <Label htmlFor="content" className="text-slate-300 text-lg mb-2">
                    Content *
                  </Label>
                  <Textarea
                    id="content"
                    placeholder="Write your blog post content here... (Supports plain text and line breaks)"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white font-mono"
                    rows={20}
                    required
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    {formData.content.split(' ').filter(word => word.length > 0).length} words
                  </p>
                </div>

                {/* Published Status */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="published"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="w-4 h-4 bg-slate-900 border-slate-700"
                  />
                  <Label htmlFor="published" className="text-slate-300">
                    Publish immediately
                  </Label>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg"
              >
                <Save size={20} className="mr-2" />
                {isSubmitting ? 'Publishing...' : 'Publish Post'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/')}
                className="border-slate-700 text-slate-300 hover:text-cyan-400 px-8 py-6 text-lg"
              >
                Cancel
              </Button>
            </div>
          </form>

          {/* Preview Section */}
          {formData.title && (
            <Card className="bg-slate-800 border-slate-700 p-8 mt-8">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Eye size={20} />
                Preview
              </h3>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold text-white">{formData.title}</h2>
                <p className="text-slate-400">{formData.excerpt}</p>
                <div className="flex gap-2">
                  <Badge className="bg-cyan-400/10 text-cyan-400">{formData.category}</Badge>
                  {formData.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-slate-700 text-slate-300">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="text-slate-300 whitespace-pre-wrap border-t border-slate-700 pt-4">
                  {formData.content.substring(0, 300)}
                  {formData.content.length > 300 && '...'}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogAdmin;
