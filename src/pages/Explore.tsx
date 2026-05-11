import { useState } from 'react';
import type { ReactNode } from 'react';
import { 
  Search, ArrowLeft,
  Cpu, Building, Stethoscope, Briefcase, GraduationCap,
  Leaf, Palette, Code, Plane, Landmark, Scale, Heart, Shield, Database
} from 'lucide-react';
import './Explore.css';

interface Career {
  id: string;
  title: string;
  salary: string;
  tag: string;
  requirement: string;
  icon: ReactNode;
}

interface CategoryRow {
  id: string;
  title: string;
  careers: Career[];
}

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories: CategoryRow[] = [
    {
      id: 'trending',
      title: '🔥 Trending in Karnataka 2024',
      careers: [
        { id: 't1', title: 'Data Scientist', salary: '₹8-20LPA', tag: 'High demand', requirement: 'Degree + Skills', icon: <Cpu size={24} className="text-cyan" /> },
        { id: 't2', title: 'Cloud Architect', salary: '₹12-30LPA', tag: 'High demand', requirement: 'B.E/B.Tech + Certs', icon: <Code size={24} className="text-gold" /> },
        { id: 't3', title: 'Cyber Security', salary: '₹6-18LPA', tag: 'High demand', requirement: 'Degree + Certs', icon: <Shield size={24} className="text-pink" /> },
        { id: 't4', title: 'Digital Marketer', salary: '₹4-12LPA', tag: 'Growing', requirement: 'Any degree + Skills', icon: <Briefcase size={24} className="text-cyan" /> },
        { id: 't5', title: 'AI/ML Engineer', salary: '₹10-25LPA', tag: 'High demand', requirement: 'B.E/B.Tech CS/AI', icon: <Cpu size={24} className="text-gold" /> },
      ]
    },
    {
      id: 'highest-paying',
      title: '💰 Highest Paying Careers',
      careers: [
        { id: 'h1', title: 'Investment Banker', salary: '₹15-40LPA', tag: 'Competitive', requirement: 'MBA Finance / CA', icon: <Landmark size={24} className="text-gold" /> },
        { id: 'h2', title: 'Surgeon / Specialist', salary: '₹12-35LPA', tag: 'Long path', requirement: 'MBBS + MD/MS', icon: <Stethoscope size={24} className="text-cyan" /> },
        { id: 'h3', title: 'Corporate Lawyer', salary: '₹10-30LPA', tag: 'Competitive', requirement: 'BA LLB (NLUs)', icon: <Scale size={24} className="text-pink" /> },
        { id: 'h4', title: 'Commercial Pilot', salary: '₹15-50LPA', tag: 'High cost', requirement: 'Class 12 (PCM) + CPL', icon: <Plane size={24} className="text-cyan" /> },
      ]
    },
    {
      id: 'government',
      title: '🏛 Government Job Careers',
      careers: [
        { id: 'g1', title: 'IAS / IPS Officer', salary: '₹8-15LPA', tag: 'Highly competitive', requirement: 'Any Degree + UPSC', icon: <Landmark size={24} className="text-gold" /> },
        { id: 'g2', title: 'KAS Officer', salary: '₹6-12LPA', tag: 'Competitive', requirement: 'Any Degree + KPSC', icon: <Landmark size={24} className="text-cyan" /> },
        { id: 'g3', title: 'Bank PO (SBI/IBPS)', salary: '₹6-9LPA', tag: 'Secure', requirement: 'Any Degree', icon: <Building size={24} className="text-pink" /> },
        { id: 'g4', title: 'Defense Officer (NDA)', salary: '₹7-12LPA', tag: 'Prestigious', requirement: 'Class 12 (PCM) + NDA', icon: <Shield size={24} className="text-cyan" /> },
      ]
    },
    {
      id: 'agriculture',
      title: '🌾 Agriculture & Rural Careers',
      careers: [
        { id: 'a1', title: 'Agri Scientist', salary: '₹5-12LPA', tag: 'Research', requirement: 'B.Sc Agriculture', icon: <Leaf size={24} className="text-green" /> },
        { id: 'a2', title: 'Food Technologist', salary: '₹4-10LPA', tag: 'Growing', requirement: 'B.Tech Food Tech', icon: <Database size={24} className="text-cyan" /> },
        { id: 'a3', title: 'Dairy Technologist', salary: '₹4-8LPA', tag: 'Stable', requirement: 'B.Tech Dairy Tech', icon: <Leaf size={24} className="text-gold" /> },
      ]
    },
    {
      id: 'tech',
      title: '💻 Tech & Digital Careers',
      careers: [
        { id: 'tc1', title: 'Software Engineer', salary: '₹6-20LPA', tag: 'High demand', requirement: 'B.E/B.Tech/BCA', icon: <Code size={24} className="text-cyan" /> },
        { id: 'tc2', title: 'UI/UX Designer', salary: '₹5-15LPA', tag: 'Creative', requirement: 'Design Skills', icon: <Palette size={24} className="text-pink" /> },
        { id: 'tc3', title: 'Blockchain Dev', salary: '₹10-25LPA', tag: 'Niche', requirement: 'Coding + Web3', icon: <Code size={24} className="text-gold" /> },
      ]
    },
    {
      id: 'healthcare',
      title: '⚕ Healthcare Careers',
      careers: [
        { id: 'hc1', title: 'Doctor (MBBS)', salary: '₹8-20LPA', tag: 'Respected', requirement: 'NEET + MBBS', icon: <Stethoscope size={24} className="text-cyan" /> },
        { id: 'hc2', title: 'Nurse (B.Sc)', salary: '₹3-8LPA', tag: 'High demand', requirement: 'B.Sc Nursing', icon: <Heart size={24} className="text-pink" /> },
        { id: 'hc3', title: 'Pharmacist', salary: '₹3-7LPA', tag: 'Stable', requirement: 'B.Pharm / D.Pharm', icon: <Database size={24} className="text-gold" /> },
      ]
    },
    {
      id: 'creative',
      title: '🎨 Creative & Arts Careers',
      careers: [
        { id: 'c1', title: 'Graphic Designer', salary: '₹3-10LPA', tag: 'Creative', requirement: 'Design Portfolio', icon: <Palette size={24} className="text-pink" /> },
        { id: 'c2', title: 'Journalist', salary: '₹3-8LPA', tag: 'Dynamic', requirement: 'BA Journalism', icon: <Briefcase size={24} className="text-cyan" /> },
      ]
    },
    {
      id: 'education',
      title: '👩‍🏫 Teaching & Education',
      careers: [
        { id: 'e1', title: 'School Teacher', salary: '₹3-8LPA', tag: 'Respected', requirement: 'B.Ed + TET', icon: <GraduationCap size={24} className="text-gold" /> },
        { id: 'e2', title: 'College Professor', salary: '₹6-15LPA', tag: 'Academic', requirement: 'Master\'s + NET/Ph.D', icon: <GraduationCap size={24} className="text-cyan" /> },
      ]
    }
  ];

  return (
    <div className="explore-container animate-fade-in">
      <div className="explore-header-fixed">
        <button className="back-button" onClick={() => window.history.back()}>
          <ArrowLeft size={16} /> Back
        </button>
        
        <div className="explore-hero">
          <h1 className="text-gold">Explore Careers</h1>
          <p className="subtitle">Discover top careers, salary expectations, and skills needed.</p>
          
          <div className="search-bar-container">
            <Search size={18} className="search-icon text-cyan" />
            <input 
              type="text" 
              placeholder="Search careers, fields, skills..." 
              className="explore-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="categories-container">
        {categories.map((category) => {
          // Filter if there's a search query
          const filteredCareers = category.careers.filter(c => 
            c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            c.requirement.toLowerCase().includes(searchQuery.toLowerCase())
          );

          if (filteredCareers.length === 0 && searchQuery) return null;

          return (
            <div key={category.id} className="category-row">
              <h2 className="category-title">{category.title}</h2>
              <div className="horizontal-scroll">
                <div className="cards-wrapper">
                  {(searchQuery ? filteredCareers : category.careers).map(career => (
                    <div key={career.id} className="explore-card glass-card">
                      <div className="explore-card-header">
                        {career.icon}
                      </div>
                      <div className="explore-card-body">
                        <h3 className="career-title">{career.title}</h3>
                        <p className="career-salary text-gold">{career.salary}</p>
                        <span className="career-tag">{career.tag}</span>
                        <p className="career-req">{career.requirement}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        {/* Helper to show when no results found */}
        {searchQuery && categories.every(cat => !cat.careers.some(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.requirement.toLowerCase().includes(searchQuery.toLowerCase()))) && (
          <div className="no-results">
            <p>No careers found matching "{searchQuery}". Try a different keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
}


