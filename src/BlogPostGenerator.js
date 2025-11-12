import React, { useState } from 'react';
import { generateContent } from './geminiApi';

function BlogPostGenerator() {
  const [topic, setTopic] = useState('');
  const [blogPost, setBlogPost] = useState('');
  const [loading, setLoading] = useState(false);

  const generateBlogPost = async () => {
    setLoading(true);
    setBlogPost(''); // Clear previous blog post

    const prompt = `Write a detailed blog post about "${topic}". The blog post should be engaging, informative, and at least 500 words long. Include an introduction, several body paragraphs, and a conclusion.`;

    try {
      const generatedText = await generateContent(prompt);
      setBlogPost(generatedText);
    } catch (error) {
      setBlogPost('Error generating blog post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Generate Your Blog Post</h2>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter blog post topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
        />
      </div>
      <button
        className="btn btn-primary"
        onClick={generateBlogPost}
        disabled={loading || !topic.trim()}
      >
        {loading ? 'Generating...' : 'Generate Blog Post'}
      </button>

      {blogPost && (
        <div className="card mt-4">
          <div className="card-body">
            <h5 className="card-title">Generated Blog Post</h5>
            <p className="card-text" style={{ whiteSpace: 'pre-wrap' }}>{blogPost}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogPostGenerator;
