import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminProfile = () => {
  const navigate = useNavigate();
  const [profileImageUrl, setProfileImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchProfileSettings();
  }, []);

  const fetchProfileSettings = async () => {
    try {
      const response = await axios.get(`${API}/profile/settings`);
      setProfileImageUrl(response.data.profile_image_url);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching profile settings:', error);
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!profileImageUrl) {
      toast({
        title: "Error",
        description: "Please enter a profile image URL",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.put(`${API}/profile/settings`, {
        profile_image_url: profileImageUrl
      });
      
      toast({
        title: "Success!",
        description: "Profile picture updated successfully",
      });
      
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error updating profile:', error);
      toast({
        title: "Error",
        description: "Failed to update profile picture",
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
                Update <span className="text-cyan-400">Profile Picture</span>
              </h1>
            </div>
          </div>

          {isLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <Card className="bg-slate-800 border-slate-700 p-8 mb-6">
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="imageUrl" className="text-slate-300 text-lg mb-2">
                      Profile Image URL *
                    </Label>
                    <Input
                      id="imageUrl"
                      placeholder="https://example.com/your-image.jpg"
                      value={profileImageUrl}
                      onChange={(e) => setProfileImageUrl(e.target.value)}
                      className="bg-slate-900 border-slate-700 text-white"
                      required
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      Enter a public URL to your profile picture. You can upload to services like Imgur, CloudinaryImage removed. removed., or use a direct link.
                    </p>
                  </div>

                  {/* Preview */}
                  {profileImageUrl && (
                    <div>
                      <Label className="text-slate-300 text-lg mb-2">Preview</Label>
                      <div className="flex justify-center mt-4">
                        <div className="w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-2xl p-1">
                          <div className="w-full h-full bg-slate-900 rounded-2xl overflow-hidden">
                            <img 
                              src={profileImageUrl} 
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

                  <Card className="bg-cyan-400/10 border-cyan-400/30 p-6">
                    <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <Upload size={20} className="text-cyan-400" />
                      How to Get an Image URL
                    </h3>
                    <ul className="space-y-2 text-slate-300">
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">1.</span>
                        <span>Upload your image to <a href="https://imgur.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Imgur.com</a> or CloudinaryImage removed. removed.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">2.</span>
                        <span>Right-click on the uploaded image and select "Copy image address"</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">3.</span>
                        <span>Paste the URL in the field above</span>
                      </li>
                    </ul>
                  </Card>
                </div>
              </Card>

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg"
                >
                  <Save size={20} className="mr-2" />
                  {isSubmitting ? 'Updating...' : 'Update Profile Picture'}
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