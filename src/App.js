import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="animated-bg"></div>
      <div className="App">
        <div className="container">
          {/* Hero Section */}
          <section className="hero-section fade-in">
            <h1 className="hero-title">
              Welcome to <span className="text-gradient">Rose React</span>
            </h1>
            <p className="hero-subtitle">
              A beautiful, modern React application with stunning design and smooth animations.
              Built with best practices and ready to deploy.
            </p>
          </section>

          {/* Interactive Counter Card */}
          <div className="glass-card fade-in" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>Interactive Counter</h2>
            <div style={{ 
              fontSize: '4rem', 
              fontWeight: 'bold', 
              margin: '2rem 0',
              background: 'var(--primary-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {count}
            </div>
            <div className="btn-group">
              <button 
                className="btn btn-primary" 
                onClick={() => setCount(count + 1)}
              >
                Increment +
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setCount(0)}
              >
                Reset
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => setCount(count - 1)}
              >
                Decrement -
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            <div className="glass-card feature-card fade-in">
              <div className="feature-icon feature-icon-1">
                ⚡
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-description">
                Built with performance in mind. Optimized for speed and efficiency.
              </p>
            </div>

            <div className="glass-card feature-card fade-in">
              <div className="feature-icon feature-icon-2">
                🎨
              </div>
              <h3 className="feature-title">Beautiful Design</h3>
              <p className="feature-description">
                Modern UI with glassmorphism, gradients, and smooth animations.
              </p>
            </div>

            <div className="glass-card feature-card fade-in">
              <div className="feature-icon feature-icon-3">
                📱
              </div>
              <h3 className="feature-title">Fully Responsive</h3>
              <p className="feature-description">
                Works perfectly on all devices, from mobile to desktop.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <section className="cta-section fade-in">
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>
              Ready to Get Started?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              Customize this template and make it your own!
            </p>
            <div className="btn-group">
              <button className="btn btn-primary">
                Get Started
              </button>
              <button className="btn btn-secondary">
                Learn More
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
