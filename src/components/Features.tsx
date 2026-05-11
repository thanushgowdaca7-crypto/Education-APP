import { MessageSquare, LayoutGrid, Target, Award } from 'lucide-react';
import './Features.css';

export default function Features() {
  const features = [
    {
      icon: <MessageSquare size={28} className="text-cyan" />,
      title: "AI Career Counselor",
      desc: "Chat with Mitra in your regional language. Get personalized advice based on your interests and skills."
    },
    {
      icon: <LayoutGrid size={28} className="text-gold" />,
      title: "Stream Selection",
      desc: "Detailed guides for Science, Commerce, and Arts streams. Know which path suits you best."
    },
    {
      icon: <Target size={28} className="text-cyan" />,
      title: "Entrance Exams",
      desc: "Information on CET, NEET, JEE, and other state/national level entrance examinations."
    },
    {
      icon: <Award size={28} className="text-gold" />,
      title: "Skill Development",
      desc: "Discover essential skills and free resources to build a strong profile for your future career."
    }
  ];

  return (
    <section className="features">
      <div className="container">
        <h2 className="section-title">Why Choose <span className="text-cyan">PathFinder Mitra</span>?</h2>
        
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card glass-card animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
