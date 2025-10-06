// src/pages/About/About.jsx
import React from 'react';

// ⚠️ لازم يكون فيه export default
const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold">About Page</h1>
        <p>This is the about page content.</p>
      </div>
    </div>
  );
};

// ✅ ده اللي ناقص
export default About;