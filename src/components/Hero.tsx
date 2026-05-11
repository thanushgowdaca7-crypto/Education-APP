import { ArrowRight, BookOpen, GraduationCap, Map } from 'lucide-react';
import './Hero.css';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container hero-container animate-fade-in">
        <div className="hero-badge">✨ AI-Powered Career Guidance</div>
        <h1 className="hero-title">
          Your Future <span className="text-cyan">Starts Here</span>
        </h1>
        <p className="hero-subtitle">
          Free career guidance for rural Indian students in Kannada, Hindi, Tamil & English. 
          Discover your path after 10th & 12th with PathFinder Mitra.
        </p>
        
        <div className="hero-cta">
          <button className="btn btn-primary" onClick={() => navigate('/ask')}>
            Ask Mitra AI <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/explore')}>
            Explore Paths <Map size={18} />
          </button>
        </div>

        <div className="hero-stats">
          <div className="stat-card glass-card">
            <GraduationCap className="stat-icon text-cyan" size={32} />
            <div className="stat-info">
              <h3>After 10th</h3>
              <p>PUC, Diploma, ITI</p>
            </div>
          </div>
          <div className="stat-card glass-card">
            <BookOpen className="stat-icon text-gold" size={32} />
            <div className="stat-info">
              <h3>After 12th</h3>
              <p>Degree, Engineering, Medical</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
