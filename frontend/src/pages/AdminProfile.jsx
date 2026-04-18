import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { ArrowLeft, Save, Upload, Image } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    profile_image_url: '',
    about_title: '',
    about_text: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchProfileSettings();
  }, []);

  const fetchProfileSettings = async () => {
    try {
      const response = await axios.get(`${API}/profile/settings`);
      setFormData(response.data);
      setPreviewUrl(response.data.profile_image_url.startsWith('http') 
        ? response.data.profile_image_url 
        : `${BACKEND_URL}${response.data.profile_image_url}`
      );
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching profile settings:', error);
      setIsLoading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Error",
          description: "Please select an image file",
          variant: "destructive"
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Error",
          description: "Image size must be less than 5MB",
          variant: "destructive"
        });
        return;
      }

      setSelectedFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadImage = async () => {
    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Please select an image first",
        variant: "destructive"
      });
      return;
    }

    const formDataUpload = new FormData();
    formDataUpload.append('file', selectedFile);

    try {
      setUploadProgress(10);
      const response = await axios.post(`${API}/upload/profile-image`, formDataUpload, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        }
      });

      setFormData({
        ...formData,
        profile_image_url: response.data.image_url
      });

      toast({
        title: "Success!",
        description: "Image uploaded successfully",
      });

      setSelectedFile(null);
      setUploadProgress(0);
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive"
      });
      setUploadProgress(0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setIsSubmitting(true);

    try {
      await axios.put(`${API}/profile/settings`, formData);
      
      toast({
        title: "Success!",
        description: "Profile updated successfully",
      });
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error updating profile:', error);
      toast({
        title: "Error",
        description: "Failed to update profile",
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
                Edit <span className="text-cyan-400">Profile & About Me</span>
              </h1>
            </div>
          </div>

          {isLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Profile Picture Section */}
              <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Image size={20} className="text-cyan-400" />
                  Profile Picture
                </h3>
                
                <div className="space-y-6">
                  {/* File Upload */}
                  <div>
                    <Label htmlFor="imageFile" className="text-slate-300 text-lg mb-2">
                      Upload New Image (JPEG/PNG) *
                    </Label>
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <Input
                          id="imageFile"
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="bg-slate-900 border-slate-700 text-white"
                        />
                        <p className="text-sm text-slate-500 mt-2">
                          Max size: 5MB. Supported formats: JPG, PNG, JPEG
                        </p>
                      </div>
                      <Button
                        type="button"
                        onClick={handleUploadImage}
                        disabled={!selectedFile || uploadProgress > 0}
                        className="bg-cyan-500 hover:bg-cyan-600 text-white"
                      >
                        <Upload size={16} className="mr-2" />
                        {uploadProgress > 0 ? `${uploadProgress}%` : 'Upload'}
                      </Button>
                    </div>
                  </div>

                  {/* Preview */}
                  {previewUrl && (
                    <div>
                      <Label className="text-slate-300 text-lg mb-2">Preview</Label>
                      <div className="flex justify-center mt-4">
                        <div className="w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-2xl p-1">
                          <div className="w-full h-full bg-slate-900 rounded-2xl overflow-hidden">
                            <img 
                              src={previewUrl} 
                              alt="Profile Preview"
                              className="w-full h-full object-cover rounded-2xl"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/320?text=Invalid+Image';
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* About Me Section */}
              <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
                <h3 className="text-xl font-bold text-white mb-6">About Me Content</h3>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="aboutTitle" className="text-slate-300 text-lg mb-2">
                      About Section Title
                    </Label>
                    <Input
                      id="aboutTitle"
                      placeholder="e.g., Computer Science Graduate..."
                      value={formData.about_title}
                      onChange={(e) => setFormData({ ...formData, about_title: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="aboutText" className="text-slate-300 text-lg mb-2">
                      About Me Text
                    </Label>
                    <Textarea
                      id="aboutText"
                      placeholder="Write about yourself, your journey, skills, and passion..."
                      value={formData.about_text}
                      onChange={(e) => setFormData({ ...formData, about_text: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white"
                      rows={10}
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      This will appear in the About section. Leave empty to use the default text.
                    </p>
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
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
