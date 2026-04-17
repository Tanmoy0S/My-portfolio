import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import BlogPostDetail from './pages/BlogPostDetail';
import BlogAdmin from './pages/BlogAdmin';
import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/blog/:postId" element={<BlogPostDetail />} />
          <Route path="/blog/admin" element={<BlogAdmin />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;