import { useState } from 'react';
import { Calendar, Bot, ExternalLink, GraduationCap, IndianRupee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Exams.css';

interface ExamType {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  classReq: string;
  category: string;
  fee: string;
  description: string;
  type: string[];
  videoLink?: string;
}

export default function Exams() {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const exams: ExamType[] = [
    {
      id: 'sslc',
      title: 'SSLC (10th)',
      subtitle: 'Karnataka Secondary School Leaving Certificate',
      date: 'March-April',
      classReq: 'Class 10',
      category: 'School',
      fee: '',
      description: 'Karnataka 10th board exam.',
      type: ['Karnataka State']
    },
    {
      id: 'puc',
      title: 'II PUC (12th)',
      subtitle: 'Karnataka Pre-University 2nd-year exam',
      date: 'March',
      classReq: 'Class 12',
      category: 'School',
      fee: '',
      description: '12th board exam in Karnataka.',
      type: ['Karnataka State']
    },
    {
      id: 'kcet',
      title: 'KCET',
      subtitle: 'Karnataka Common Entrance Test',
      date: 'April-May',
      classReq: 'Class 12',
      category: 'Engineering/Medical',
      fee: '₹500',
      description: 'For B.E., B.Pharm, Agri, Veterinary in Karnataka.',
      type: ['Karnataka State']
    },
    {
      id: 'jee-main',
      title: 'JEE Main',
      subtitle: 'Joint Entrance Examination',
      date: 'Jan & April',
      classReq: 'Class 12',
      category: 'Engineering',
      fee: '₹1,000',
      description: 'Entry to NITs, IIITs, CFTIs and JEE Advanced for IITs.',
      type: ['National']
    },
    {
      id: 'jee-adv',
      title: 'JEE Advanced',
      subtitle: 'JEE Advanced',
      date: 'May-June',
      classReq: 'Class 12',
      category: 'Engineering',
      fee: '₹2,800',
      description: 'Top 2.5L from JEE Main -> IITs.',
      type: ['National']
    },
    {
      id: 'neet',
      title: 'NEET UG',
      subtitle: 'National Eligibility cum Entrance Test',
      date: 'May',
      classReq: 'Class 12',
      category: 'Medical',
      fee: '₹1,700',
      description: 'MBBS, BDS, BAMS, BHMS, B.V.Sc.',
      type: ['National']
    },
    {
      id: 'clat',
      title: 'CLAT',
      subtitle: 'Common Law Admission Test',
      date: 'December',
      classReq: 'Class 12',
      category: 'Law',
      fee: '₹4,000',
      description: 'Entry to NLUs (5-yr BA LLB).',
      type: ['National']
    },
    {
      id: 'nda',
      title: 'NDA',
      subtitle: 'National Defence Academy',
      date: 'April & September',
      classReq: 'Class 12',
      category: 'Defence',
      fee: '₹100',
      description: 'Joint Defence cadet entry — Army, Navy, Air Force.',
      type: ['National']
    },
    {
      id: 'cuet',
      title: 'CUET UG',
      subtitle: 'Common University Entrance Test',
      date: 'May-June',
      classReq: 'Class 12',
      category: 'All UG',
      fee: '₹650',
      description: 'Central university admissions.',
      type: ['National']
    },
    {
      id: 'ibps',
      title: 'IBPS PO/Clerk',
      subtitle: 'Institute of Banking Personnel Selection',
      date: 'Aug-Nov',
      classReq: 'Class Graduate',
      category: 'Banking',
      fee: '₹850',
      description: 'Public sector bank jobs.',
      type: ['National']
    },
    {
      id: 'ssc',
      title: 'SSC CHSL',
      subtitle: 'Staff Selection Commission CHSL',
      date: 'April-June',
      classReq: 'Class 12',
      category: 'Govt Jobs',
      fee: '₹100',
      description: 'Govt clerk/typist jobs after 12th.',
      type: ['National']
    },
    {
      id: 'kpsc',
      title: 'KAS / KPSC',
      subtitle: 'Karnataka Administrative Services',
      date: 'Annual',
      classReq: 'Class Graduate',
      category: 'Civil Services',
      fee: '₹500',
      description: 'State civil services in Karnataka.',
      type: ['Karnataka State']
    },
    {
      id: 'upsc',
      title: 'UPSC CSE',
      subtitle: 'Civil Services Examination',
      date: 'May (Prelims)',
      classReq: 'Class Graduate',
      category: 'Civil Services',
      fee: '₹100',
      description: 'IAS, IPS, IFS.',
      type: ['National']
    },
    {
      id: 'agniveer',
      title: 'Agniveer',
      subtitle: 'Agnipath Scheme',
      date: 'Multiple cycles',
      classReq: 'Class 10/12',
      category: 'Defence',
      fee: 'Free',
      description: '4-year military service entry.',
      type: ['National']
    },
    {
      id: 'nsp',
      title: 'NSP Scholarships',
      subtitle: 'National Scholarship Portal',
      date: 'Oct-Nov',
      classReq: 'Class All',
      category: 'Scholarships',
      fee: 'Free',
      description: 'Apply for SC/ST/OBC/Minority scholarships.',
      type: ['Scholarships']
    },
    {
      id: 'vidyasiri',
      title: 'Vidyasiri',
      subtitle: 'Karnataka Hostel & Scholarship',
      date: 'July-Sept',
      classReq: 'Class All',
      category: 'Scholarships',
      fee: 'Free',
      description: 'Free hostel & food for OBC/Minority Karnataka students.',
      type: ['Karnataka State', 'Scholarships']
    }
  ];

  const filters = [
    { label: 'All', color: '#facc15' },
    { label: 'National', color: '#ef4444' },
    { label: 'Karnataka State', color: '#f59e0b' },
    { label: 'Scholarships', color: '#22c55e' }
  ];

  const filteredExams = activeFilter === 'All' 
    ? exams 
    : exams.filter(exam => exam.type.includes(activeFilter));

  return (
    <div className="container exams-page animate-fade-in">
      <div className="page-header" style={{ alignItems: 'flex-start', textAlign: 'left', marginLeft: '0', maxWidth: '800px' }}>
        <div className="header-icon-container" style={{ display: 'inline-flex', background: 'rgba(255, 255, 255, 0.1)', padding: '12px', borderRadius: '12px', marginBottom: '1rem' }}>
          <Calendar size={40} className="text-cyan" />
        </div>
        <h1 className="text-gold" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Exam Calendar</h1>
        <p className="subtitle" style={{ fontSize: '1.1rem', opacity: '0.8' }}>
          All major exams for class 9-12 and beyond. Filter by type. Ask Mitra to make a study plan.
        </p>
      </div>

      <div className="filters-container">
        {filters.map((filter) => (
          <button 
            key={filter.label} 
            className={`filter-btn ${activeFilter === filter.label ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.label)}
          >
            {filter.label !== 'All' && (
              <span className="dot" style={{ backgroundColor: filter.color }}></span>
            )}
            {filter.label}
          </button>
        ))}
      </div>

      <div className="exams-grid">
        {filteredExams.map((exam) => (
          <div key={exam.id} className="exam-card glass-card">
            <div className="exam-card-header">
              <div className="exam-icon-wrapper">
                <Calendar size={20} className="text-cyan" />
              </div>
              <div className="exam-title-wrapper">
                <h2 className="exam-title">{exam.title}</h2>
                <p className="exam-subtitle">{exam.subtitle}</p>
              </div>
            </div>
            
            <div className="exam-tags">
              <span className="exam-tag date-tag">
                <Calendar size={12} /> {exam.date}
              </span>
              <span className="exam-tag class-tag">
                <GraduationCap size={12} /> {exam.classReq}
              </span>
              <span className="exam-tag plain-tag">
                {exam.category}
              </span>
              {exam.fee && (
                <span className="exam-tag fee-tag">
                  {exam.fee === 'Free' ? (
                    <span style={{ color: '#22c55e', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <IndianRupee size={12} /> Free
                    </span>
                  ) : (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <IndianRupee size={12} /> {exam.fee}
                    </span>
                  )}
                </span>
              )}
            </div>
            
            <p className="exam-desc">{exam.description}</p>
            
            <div className="exam-actions">
              <button className="primary-btn study-plan-btn" onClick={() => navigate('/ask')}>
                <Bot size={16} /> Make my study plan
              </button>
              <a 
                href={exam.videoLink || `https://www.youtube.com/results?search_query=${encodeURIComponent(exam.title + ' exam preparation strategy')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="outline-btn videos-btn" 
                style={{ textDecoration: 'none' }}
              >
                <ExternalLink size={16} /> Free videos
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
