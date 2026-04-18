import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import BlogPostDetail from './pages/BlogPostDetail';
import BlogAdmin from './pages/BlogAdmin';
import AdminDashboard from './pages/AdminDashboard';
import AdminProjects from './pages/AdminProjects';
import AdminExperience from './pages/AdminExperience';
import AdminEducation from './pages/AdminEducation';
import AdminProfile from './pages/AdminProfile';
import AdminSkills from './pages/AdminSkills';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/blog/:postId" element={<BlogPostDetail />} />
          <Route path="/blog/admin" element={<BlogAdmin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/projects" element={<AdminProjects />} />
          <Route path="/admin/experience" element={<AdminExperience />} />
          <Route path="/admin/education" element={<AdminEducation />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
          <Route path="/admin/skills" element={<AdminSkills />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;