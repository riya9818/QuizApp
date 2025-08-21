import { useContext, useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext, type IAuthContext } from "../../App";
import AuthHomePage from "../Components/HomePage/AuthHomePage";
import "../styles/HomePage.css";

function HomePage() {
  const { isAuth } = useContext<IAuthContext>(AuthContext);
  const [typedText, setTypedText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const fullText = "Challenge Your Knowledge";

  useEffect(() => {
    setIsVisible(true);
    let index = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  if (isAuth) {
    return <AuthHomePage />;
  }

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className={`hero-text ${isVisible ? 'fade-in' : ''}`}>
            <h1 className="hero-title">
              {typedText}
              <span className="cursor">|</span>
            </h1>
            <p className="hero-subtitle">
              Master any topic with interactive quizzes designed by professionals. 
              Test your knowledge, track your progress, and compete with others.
            </p>
            <div className="hero-buttons">
              <NavLink to="/register" className="btn-primary">
                Get Started
              </NavLink>
              <NavLink to="/about" className="btn-secondary">
                Learn More
              </NavLink>
            </div>
          </div>
          
          <div className={`hero-visual ${isVisible ? 'slide-in' : ''}`}>
            <div className="quiz-card-preview">
              <div className="quiz-card">
                <div className="card-header">Sample Quiz</div>
                <div className="card-question">What is the capital of France?</div>
                <div className="card-options">
                  <div className="option">A. London</div>
                  <div className="option correct">B. Paris</div>
                  <div className="option">C. Berlin</div>
                  <div className="option">D. Madrid</div>
                </div>
                <div className="card-progress">
                  <div className="progress-bar">
                    <div className="progress-fill"></div>
                  </div>
                  <span className="progress-text">Question 1 of 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-bubble bubble-1">?</div>
          <div className="floating-bubble bubble-2">!</div>
          <div className="floating-bubble bubble-4">✓</div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">10,000+</div>
            <div className="stat-label">Questions Available</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5,000+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Quiz Categories</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose QuizApp?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-circle">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              <h3>Expert-Created Content</h3>
              <p>All quizzes are crafted by industry professionals and subject matter experts.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-circle">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z"/>
                  </svg>
                </div>
              </div>
              <h3>Track Your Progress</h3>
              <p>Monitor your learning journey with detailed analytics and performance insights.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">
                <div className="icon-circle">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                  </svg>
                </div>
              </div>
              <h3>Create & Share</h3>
              <p>Build your own quizzes and share them with the community or keep them private.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Sign Up</h3>
              <p>Create your account as a professional or admin in seconds.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Choose Topic</h3>
              <p>Browse through our extensive library of quiz categories.</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Start Learning</h3>
              <p>Take quizzes, track progress, and improve your knowledge.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Test Your Knowledge?</h2>
          <p>Join thousands of learners who are already improving their skills</p>
          <NavLink to="/register" className="cta-button">
            Start Your First Quiz
          </NavLink>
        </div>
      </section>
    </div>
  );
}

export default HomePage;