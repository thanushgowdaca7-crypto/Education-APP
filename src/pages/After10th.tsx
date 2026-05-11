import { useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown, ChevronUp, Star, PlayCircle, GraduationCap, Palette, Wrench, Settings, Shield, IndianRupee, TriangleRight, Laptop } from 'lucide-react';
import './After10th.css';

interface PathOption {
  title: string;
  subtitle: string;
  duration: string;
  salary: string;
  rating: number;
  icon: ReactNode;
  details: string[];
  videoTitle: string;
  youtubeId: string;
}

export default function After10th() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
    setPlayingVideo(null); // Reset video state on toggle
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star 
          key={i} 
          size={14} 
          fill={i <= rating ? "var(--accent-gold)" : "transparent"} 
          color={i <= rating ? "var(--accent-gold)" : "rgba(255,255,255,0.2)"} 
          style={{ marginRight: '2px' }}
        />
      );
    }
    return stars;
  };

  const paths: PathOption[] = [
    {
      title: "Science Stream (PUC / 11-12)",
      subtitle: "Engineering, Medicine, Defence, Research",
      duration: "2 years",
      salary: "₹3-25 LPA later",
      rating: 4,
      icon: <TriangleRight size={32} className="path-icon text-gray" style={{ fill: '#94a3b8' }} />,
      details: [
        "PCM → Engineering, Architecture, Pilot, Defence",
        "PCB → Medicine, Pharmacy, Nursing, Biotech",
        "PCMB → Flexible for both streams",
        "Key exams: JEE Main, NEET, Karnataka CET",
        "Best for students scoring 75%+ in Maths/Science"
      ],
      videoTitle: "science stream after 10th in Kannada",
      youtubeId: "7YKcYDk-dDU"
    },
    {
      title: "Commerce Stream (PUC / 11-12)",
      subtitle: "CA, CS, Banking, Finance, MBA",
      duration: "2 years",
      salary: "₹3-20 LPA later",
      rating: 3,
      icon: <IndianRupee size={32} className="path-icon text-gold" style={{ background: '#f59e0b', borderRadius: '50%', color: '#020617', padding: '4px' }} />,
      details: [
        "CEBA/SEBA → Chartered Accountancy, Company Secretary",
        "Focus on Economics, Business Studies, Accountancy",
        "Good for students interested in business, finance, and numbers"
      ],
      videoTitle: "commerce stream after 10th explained",
      youtubeId: "_pM0w633NHM"
    },
    {
      title: "Arts / Humanities (PUC / 11-12)",
      subtitle: "Law, Civil Services, Journalism, Psychology",
      duration: "2 years",
      salary: "₹2-30 LPA later",
      rating: 2,
      icon: <Palette size={32} className="path-icon text-pink" color="#ec4899" />,
      details: [
        "HEPS → History, Economics, Political Science, Sociology",
        "Best foundation for UPSC / KAS (Civil Services)",
        "Great for creative thinkers and writers"
      ],
      videoTitle: "arts stream scope and jobs",
      youtubeId: "8B36UnHQNBo"
    },
    {
      title: "ITI (Industrial Training Institute)",
      subtitle: "Earn while you learn — direct job placement",
      duration: "1-2 years",
      salary: "₹1.8-4 LPA from day 1",
      rating: 2,
      icon: <Wrench size={32} className="path-icon text-gray" color="#cbd5e1" />,
      details: [
        "Electrician, Fitter, Welder, Mechanic",
        "Direct practical training with stipends",
        "High demand in manufacturing and industries"
      ],
      videoTitle: "ITI courses after 10th",
      youtubeId: "mRCUzu9iS3k"
    },
    {
      title: "Polytechnic Diploma",
      subtitle: "Diploma in Engineering — lateral entry to B.E.",
      duration: "3 years",
      salary: "₹2.5-6 LPA",
      rating: 3,
      icon: <Settings size={32} className="path-icon text-gray" color="#cbd5e1" />,
      details: [
        "Diploma in Civil, Mechanical, Computer Science, etc.",
        "Can directly join 2nd year of Engineering (B.E) after completion",
        "Practical engineering skills"
      ],
      videoTitle: "polytechnic vs puc after 10th",
      youtubeId: "SFucHXpcpQw"
    },
    {
      title: "Military / NDA / Navy",
      subtitle: "Serve the nation. Salary from day 1.",
      duration: "Varies",
      salary: "₹56,000+/month from day 1",
      rating: 5,
      icon: <Shield size={32} className="path-icon text-green" color="#22c55e" />,
      details: [
        "Join through NDA (National Defence Academy)",
        "Requires Science stream (PCM) for Air Force/Navy",
        "Rigorous physical and medical standards"
      ],
      videoTitle: "how to join NDA after 10th",
      youtubeId: "l8UmzDyJUDs"
    },
    {
      title: "Short-term Skill Courses",
      subtitle: "PMKVY, NSDC — fast track to a job",
      duration: "3-6 months",
      salary: "₹1.5-3 LPA",
      rating: 1,
      icon: <Laptop size={32} className="path-icon text-cyan" color="#06b6d4" />,
      details: [
        "Data Entry, Graphic Design, Hardware Networking",
        "Short 3-6 month certifications",
        "Government sponsored free courses available under PMKVY"
      ],
      videoTitle: "pmkvy free courses after 10th",
      youtubeId: "VgUWj6uJ9AM"
    }
  ];

  return (
    <div className="container after-10th-page animate-fade-in">
      <div className="page-header">
        <GraduationCap size={48} className="header-icon" />
        <h1 className="text-gold">What After 10th?</h1>
        <p className="subtitle">
          Seven real paths after SSLC. Pick the one that fits your strengths and family situation — every path leads somewhere good.
        </p>
      </div>

      <div className="paths-grid">
        {paths.map((path, idx) => (
          <div key={idx} className={`path-card glass-card ${expandedIndex === idx ? 'expanded' : ''}`}>
            <div className="path-header" onClick={() => toggleAccordion(idx)}>
              <div className="path-icon-wrapper">
                {path.icon}
              </div>
              <div className="path-info">
                <h3>{path.title}</h3>
                <p className="text-cyan path-subtitle">{path.subtitle}</p>
                <div className="path-meta">
                  <span className="meta-item">⏱ {path.duration}</span>
                  <span className="meta-item">₹ {path.salary}</span>
                  <span className="meta-item stars">{renderStars(path.rating)}</span>
                </div>
              </div>
              <div className="path-toggle">
                {expandedIndex === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {expandedIndex === idx && (
              <div className="path-content animate-fade-in">
                <ul className="details-list">
                  {path.details.map((detail, dIdx) => (
                    <li key={dIdx}>
                      <span className="bullet text-gold">•</span> {detail}
                    </li>
                  ))}
                </ul>

                <div className="video-section">
                  <div className="video-header" onClick={() => setPlayingVideo(idx)} style={{ cursor: 'pointer' }}>
                    <span className="video-label"><PlayCircle size={16} className="text-red" color="#ef4444" /> Watch a concept video</span>
                    <span className="video-link text-cyan">{path.videoTitle}</span>
                  </div>
                  <div className="video-container" onClick={() => setPlayingVideo(idx)} style={{ cursor: 'pointer' }}>
                    {playingVideo === idx ? (
                      <iframe 
                        width="100%" 
                        height="300" 
                        src={`https://www.youtube.com/embed/${path.youtubeId}?autoplay=1`} 
                        title="YouTube video player" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                        style={{ display: 'block' }}
                      ></iframe>
                    ) : (
                      <div className="video-placeholder flex-center" style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#262626' }}>
                        <PlayCircle size={48} color="rgba(255,255,255,0.2)" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="parents-section glass-card" style={{ marginTop: '2rem', padding: '1.5rem', borderColor: 'rgba(255,255,255,0.1)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', marginBottom: '1rem' }}>
          👨‍👩‍👧 For Parents <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 'normal' }}>(tap to read)</span>
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>"Is Arts useless?"</strong> — No. IAS officers, lawyers, judges, journalists, IFS — all start with Arts. It's a strong, respected path.
          </p>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>"Can my child do ITI and still have a good future?"</strong> — Yes. ITI students get hired by railways, defence, factories, and many earn ₹40k+/month abroad as welders/electricians.
          </p>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.5' }}>
            <strong style={{ color: '#fff' }}>"What if we can't afford college?"</strong> — Govt scholarships pay 100% for SC/ST/OBC/Minority students. Vidyasiri gives free hostel + food. PMKVY courses are FREE.
          </p>
        </div>
      </div>
    </div>
  );
}
