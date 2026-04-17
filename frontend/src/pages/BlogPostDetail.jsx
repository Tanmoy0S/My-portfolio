import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Calendar, Clock, Heart, MessageCircle, Send } from 'lucide-react';
import axios from 'axios';
import { toast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BlogPostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [commentForm, setCommentForm] = useState({
    author_name: '',
    author_email: '',
    comment_text: ''
  });

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${API}/blog/posts/${postId}`);
      setPost(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching post:', error);
      toast({
        title: "Error",
        description: "Failed to load blog post",
        variant: "destructive"
      });
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (liked) return;
    
    try {
      const response = await axios.post(`${API}/blog/posts/${postId}/like`);
      setPost({ ...post, likes: response.data.likes });
      setLiked(true);
      toast({
        title: "Liked!",
        description: "Thanks for the support!",
      });
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    
    if (!commentForm.author_name || !commentForm.comment_text) {
      toast({
        title: "Error",
        description: "Please fill in your name and comment",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await axios.post(
        `${API}/blog/posts/${postId}/comments`,
        commentForm
      );
      
      setPost({
        ...post,
        comments: [...post.comments, response.data]
      });
      
      setCommentForm({
        author_name: '',
        author_email: '',
        comment_text: ''
      });
      
      toast({
        title: "Comment Added!",
        description: "Your comment has been posted successfully",
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Failed to add comment",
        variant: "destructive"
      });
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      Cybersecurity: 'bg-red-400/10 text-red-400 border-red-400/30',
      Automation: 'bg-blue-400/10 text-blue-400 border-blue-400/30',
      Career: 'bg-green-400/10 text-green-400 border-green-400/30'
    };
    return colors[category] || 'bg-gray-400/10 text-gray-400 border-gray-400/30';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-slate-400 text-lg">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 text-lg mb-4">Blog post not found</p>
          <Button onClick={() => navigate('/')}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-8 text-slate-400 hover:text-cyan-400"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Portfolio
          </Button>

          {/* Blog Post Content */}
          <article>
            {/* Header */}
            <header className="mb-8">
              <Badge className={`${getCategoryColor(post.category)} mb-4`}>
                {post.category}
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
                <span>•</span>
                <span>By {post.author}</span>
                <span>•</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Heart size={16} />
                    {post.likes} likes
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={16} />
                    {post.comments.length} comments
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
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
            </header>

            {/* Content */}
            <Card className="bg-slate-800 border-slate-700 p-8 mb-8">
              <div className="prose prose-invert prose-cyan max-w-none">
                <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </div>
              </div>
            </Card>

            {/* Like Button */}
            <div className="flex justify-center mb-12">
              <Button
                onClick={handleLike}
                disabled={liked}
                className={`${
                  liked
                    ? 'bg-pink-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                } px-8 py-6 text-lg transition-all duration-300`}
              >
                <Heart size={20} className={`mr-2 ${liked ? 'fill-current' : ''}`} />
                {liked ? 'Liked!' : 'Like this post'}
              </Button>
            </div>

            {/* Comments Section */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageCircle size={24} />
                Comments ({post.comments.length})
              </h2>

              {/* Comment Form */}
              <Card className="bg-slate-800 border-slate-700 p-6 mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">Leave a Comment</h3>
                <form onSubmit={handleCommentSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        placeholder="Your Name *"
                        value={commentForm.author_name}
                        onChange={(e) => setCommentForm({ ...commentForm, author_name: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email (optional)"
                        value={commentForm.author_email}
                        onChange={(e) => setCommentForm({ ...commentForm, author_email: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white"
                      />
                    </div>
                  </div>
                  <Textarea
                    placeholder="Write your comment here..."
                    value={commentForm.comment_text}
                    onChange={(e) => setCommentForm({ ...commentForm, comment_text: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white min-h-[120px]"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-cyan-500 hover:bg-cyan-600 text-white"
                  >
                    <Send size={16} className="mr-2" />
                    Post Comment
                  </Button>
                </form>
              </Card>

              {/* Comments List */}
              <div className="space-y-4">
                {post.comments.length === 0 ? (
                  <p className="text-slate-400 text-center py-8">
                    No comments yet. Be the first to comment!
                  </p>
                ) : (
                  post.comments.map((comment) => (
                    <Card key={comment.id} className="bg-slate-800 border-slate-700 p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-white">{comment.author_name}</h4>
                        <span className="text-sm text-slate-500">
                          {new Date(comment.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <p className="text-slate-400">{comment.comment_text}</p>
                    </Card>
                  ))
                )}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;
