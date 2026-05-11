import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Bot, GraduationCap, BookOpen, Map, 
  Database, Calendar, Video, Sparkles, 
  Star, User, Shield, Stethoscope, Wrench 
} from 'lucide-react';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();

  const gridItems = [
    { title: 'AI Chat Guide', icon: <Bot size={24} color="#000" />, bgColor: '#facc15', link: '/ask' },
    { title: 'After 10th Guide', icon: <GraduationCap size={24} color="#fff" />, bgColor: '#06b6d4', link: '/after-10th' },
    { title: 'After 12th Guide', icon: <BookOpen size={24} color="#fff" />, bgColor: '#ec4899', link: '/after-12th' },
    { title: 'Career Roadmaps', icon: <Map size={24} color="#fff" />, bgColor: '#22c55e', link: '/explore' },
    { title: 'Skill Tests', icon: <Database size={24} color="#000" />, bgColor: '#f97316', link: '/explore' },
    { title: 'Exam Calendar', icon: <Calendar size={24} color="#fff" />, bgColor: '#3b82f6', link: '/exams' },
    { title: 'Video Lessons', icon: <Video size={24} color="#000" />, bgColor: '#f59e0b', link: '/explore' },
    { title: 'Skill Recommendations', icon: <Sparkles size={24} color="#000" />, bgColor: '#2dd4bf', link: '/explore' }
  ];

  const testimonials = [
    { 
      name: 'Kavya', 
      location: 'Hassan, Mysuru', 
      outcome: 'Software Engineer @ Infosys',
      icon: <User size={32} color="#facc15" /> 
    },
    { 
      name: 'Manjunath', 
      location: 'Mandya', 
      outcome: 'Sub-Inspector, KSP',
      icon: <Shield size={32} color="#06b6d4" /> 
    },
    { 
      name: 'Lakshmi', 
      location: 'Hassan', 
      outcome: 'Staff Nurse, NIMHANS',
      icon: <Stethoscope size={32} color="#facc15" /> 
    },
    { 
      name: 'Arjun', 
      location: 'Chamarajanagar', 
      outcome: 'Diploma -> ITI Welder, Dubai',
      icon: <Wrench size={32} color="#cbd5e1" /> 
    }
  ];

  return (
    <div className="home-container animate-fade-in">
      {/* Floating Stars Background */}
      <div className="stars-bg"></div>

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-badge">
          🚀 AI Powered - Made for Bharat
        </div>
        <h1 className="home-title">Your Future Starts Here</h1>
        <p className="home-subtitle">
          Free career guidance in your language, for students like you
        </p>

        <div className="home-cta">
          <button className="primary-btn hero-btn" onClick={() => navigate('/explore')}>
            🧩 Find My Career Path <ArrowRight size={18} />
          </button>
          <button className="outline-btn hero-btn" onClick={() => navigate('/ask')}>
            <Bot size={18} /> Talk to AI Guide
          </button>
        </div>

        {/* Floating Icons Arc */}
        <div className="floating-arc">
          <div className="float-icon i-1"><User size={20} color="#facc15" /></div>
          <div className="float-icon i-2"><GraduationCap size={20} color="#ec4899" /></div>
          <div className="float-icon i-3"><BookOpen size={20} color="#06b6d4" /></div>
          <div className="float-icon i-4"><Shield size={20} color="#f97316" /></div>
          <div className="float-icon i-5"><Stethoscope size={20} color="#facc15" /></div>
          <div className="float-icon i-6"><Wrench size={20} color="#2dd4bf" /></div>
          <div className="float-icon i-7"><Map size={20} color="#22c55e" /></div>
          <div className="float-icon i-8"><Database size={20} color="#ec4899" /></div>
        </div>
      </section>

      {/* Everything you need grid */}
      <section className="home-section">
        <h2 className="section-heading">Everything you need, in one place</h2>
        <div className="features-grid-8">
          {gridItems.map((item, idx) => (
            <div 
              key={idx} 
              className="grid-card glass-card" 
              onClick={() => navigate(item.link)}
            >
              <div className="grid-card-icon" style={{ backgroundColor: item.bgColor }}>
                {item.icon}
              </div>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Banner */}
      <section className="home-section">
        <div className="stats-banner glass-card">
          <div className="stat-item">
            <h3 className="stat-number text-gold">500+</h3>
            <p className="stat-label">Career Paths Mapped</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-gold">12</h3>
            <p className="stat-label">Indian Languages</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-gold">50,000+</h3>
            <p className="stat-label">Students Guided</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number text-gold">100%</h3>
            <p className="stat-label">Free, Forever</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-section text-center">
        <h2 className="section-heading">Real students. Real journeys.</h2>
        <div className="stars-row">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
          ))}
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testi, idx) => (
            <div key={idx} className="testimonial-card glass-card">
              <div className="testi-icon">
                {testi.icon}
              </div>
              <h3 className="testi-name">{testi.name}</h3>
              <p className="testi-location text-cyan">{testi.location}</p>
              <p className="testi-outcome">{testi.outcome}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Class CTA */}
      <section className="home-section">
        <div className="class-cta-banner glass-card">
          <h2>Which class are you in?</h2>
          <div className="class-cta-buttons">
            <button className="primary-btn" onClick={() => navigate('/after-10th')} style={{ minWidth: '150px' }}>
              Class 10
            </button>
            <button className="primary-btn" onClick={() => navigate('/after-12th')} style={{ backgroundColor: 'var(--accent-cyan)', color: '#000', minWidth: '150px' }}>
              Class 11-12
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <p>© 2026 PathFinder - Made with ♥ for students of Bharat</p>
      </footer>
    </div>
  );
}
