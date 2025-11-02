import { useState } from 'react'
import './LandingPage.css'

const LandingPage = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement registration logic
    console.log('Email submitted:', email)
  }

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="navbar">
            <div className="logo">
              <span className="logo-text">IT Platform</span>
            </div>
            <div className="nav-links">
              <a href="#features">Features</a>
              <a href="#courses">Courses</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <a href="/dashboard" className="btn btn-outline">Login</a>
              <a href="/dashboard" className="btn btn-primary">Sign Up</a>
            </div>
            <button className="menu-toggle">☰</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Master IT Skills with{' '}
              <span className="gradient-text">Innovative Learning</span>
            </h1>
            <p className="hero-description">
              Join our platform to learn QA, Fullstack Development, and other
              IT specializations. Flexible learning, mentorship support, and a
              unique payment model that grows with your success.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-large">
                Start Learning Free
              </button>
              <button className="btn btn-secondary btn-large">
                View Courses
              </button>
            </div>
            <form onSubmit={handleSubmit} className="hero-newsletter">
              <input
                type="email"
                placeholder="Enter your email for updates"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Active Students</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Expert Mentors</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">IT Courses</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Our Platform?</h2>
            <p className="section-description">
              We offer a unique learning experience tailored for your success
            </p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">01</div>
              <h3 className="feature-title">Modular Learning</h3>
              <p className="feature-description">
                Complete modules in any order you prefer. Learn at your own pace
                with flexible course structures.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">02</div>
              <h3 className="feature-title">Expert Mentorship</h3>
              <p className="feature-description">
                Get personalized guidance from experienced mentors who were
                once students themselves.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">03</div>
              <h3 className="feature-title">Success-Based Payment</h3>
              <p className="feature-description">
                Pay 20% of your income for 2 years after landing your dream job.
                No upfront costs, just commitment to success.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">04</div>
              <h3 className="feature-title">Practical Projects</h3>
              <p className="feature-description">
                Work on real-world projects with GitHub integration and hands-on
                assignments.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">05</div>
              <h3 className="feature-title">Diverse Content</h3>
              <p className="feature-description">
                Learn through videos, audio, interactive tests, and comprehensive
                text materials.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">06</div>
              <h3 className="feature-title">Bilingual Support</h3>
              <p className="feature-description">
                Available in Ukrainian and English. Learn in your preferred
                language.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section id="courses" className="specializations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">IT Specializations</h2>
            <p className="section-description">
              Choose your path and start your journey today
            </p>
          </div>
          <div className="specializations-grid">
            <div className="specialization-card">
              <h3 className="spec-title">QA Testing</h3>
              <p className="spec-description">
                Master software testing, automation, and quality assurance
                practices.
              </p>
              <button className="btn btn-outline">Explore Course</button>
            </div>
            <div className="specialization-card">
              <h3 className="spec-title">Fullstack Developer</h3>
              <p className="spec-description">
                Learn frontend and backend development with modern technologies.
              </p>
              <button className="btn btn-outline">Explore Course</button>
            </div>
            <div className="specialization-card">
              <h3 className="spec-title">Cybersecurity</h3>
              <p className="spec-description">
                Protect systems and networks from threats and vulnerabilities.
              </p>
              <button className="btn btn-outline">Coming Soon</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your IT Journey?</h2>
            <p className="cta-description">
              Join thousands of students who are building their future in IT.
              No upfront payment required - only commitment to your success.
            </p>
            <div className="cta-actions">
              <button className="btn btn-primary btn-large">
                Get Started Today
              </button>
              <button className="btn btn-secondary btn-large">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="logo">
                <span className="logo-text">IT Platform</span>
              </div>
              <p className="footer-description">
                Your gateway to mastering IT skills with innovative learning
                methods and expert mentorship.
              </p>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#">Help Center</a></li>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-links">
                <li>Email: info@itplatform.com</li>
                <li>Phone: +1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 IT Learning Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage

