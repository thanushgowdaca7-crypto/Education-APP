import { useState } from 'react';
import { Sparkles, Briefcase, Award, ExternalLink, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './After12th.css';

interface DegreeCard {
  title: string;
  salary: string;
  exam: string;
  note?: string;
}

export default function After12th() {
  const [activeTab, setActiveTab] = useState('Science PCM');
  const navigate = useNavigate();

  const tabs = ['Science PCM', 'Science PCB', 'Commerce', 'Arts / Humanities'];

  const degrees: Record<string, DegreeCard[]> = {
    'Science PCM': [
      { title: 'B.E. / B.Tech (CS, Mech, Civil, EC, AI/ML)', salary: '₹3-25 LPA', exam: 'JEE Main / KCET' },
      { title: 'B.Sc Agriculture', salary: '₹3-8 LPA + govt jobs', exam: 'ICAR / KCET', note: 'Huge for rural Karnataka - UAS Bengaluru, Dharwad' },
      { title: 'B.Sc Physics / Maths / Stats / CS', salary: '₹2.5-8 LPA', exam: 'Direct admission' },
      { title: 'BCA → MCA', salary: '₹3-10 LPA', exam: 'Direct' },
      { title: 'B.Arch (Architecture)', salary: '₹3-12 LPA', exam: 'NATA + JEE Paper 2' },
      { title: 'Merchant Navy / Pilot', salary: '₹8-80 LPA', exam: 'IMU CET / DGCA' },
      { title: 'Defence (NDA, CDS, AFCAT)', salary: '₹56,000+/month', exam: 'UPSC NDA' },
    ],
    'Science PCB': [
      { title: 'MBBS / BDS / BAMS / BHMS (Medicine)', salary: '₹6-15 LPA', exam: 'NEET UG' },
      { title: 'B.Sc Nursing', salary: '₹3-8 LPA', exam: 'KCET / Direct admission' },
      { title: 'B.Pharmacy / Pharm.D', salary: '₹2.5-6 LPA', exam: 'KCET / Direct' },
      { title: 'B.V.Sc (Veterinary Science)', salary: '₹4-10 LPA', exam: 'KCET / AIPVT' },
      { title: 'BPT (Bachelor of Physiotherapy)', salary: '₹3-7 LPA', exam: 'CET / Direct admission' },
      { title: 'B.Sc (Biotechnology / Microbiology)', salary: '₹3-8 LPA', exam: 'Direct admission' },
      { title: 'B.Sc Agriculture / Allied Sciences', salary: '₹3-8 LPA + govt jobs', exam: 'ICAR / KCET', note: 'Huge scope in research & govt sector' }
    ],
    'Commerce': [
      { title: 'B.Com / BBA / BMS', salary: '₹2.5-7 LPA', exam: 'Direct' },
      { title: 'CA (Chartered Accountant)', salary: '₹7-25 LPA', exam: 'CA Foundation → Inter → Final' },
      { title: 'CS (Company Secretary)', salary: '₹6-20 LPA', exam: 'CSEET' },
      { title: 'Banking: IBPS PO/Clerk, SBI, RBI', salary: '₹3-10 LPA + govt benefits', exam: 'IBPS / SBI / RBI' },
      { title: 'B.Com + MBA', salary: '₹6-20 LPA', exam: 'CAT / KMAT' }
    ],
    'Arts / Humanities': [
      { title: 'BA (History, Pol Sci, Psychology, English)', salary: '₹2-6 LPA', exam: 'Direct' },
      { title: 'LLB / BA LLB (Law)', salary: '₹4-25 LPA', exam: 'CLAT / KSLU' },
      { title: 'Journalism & Mass Comm', salary: '₹3-10 LPA', exam: 'Direct / IIMC' },
      { title: 'BSW (Social Work)', salary: '₹2.5-6 LPA + NGO/govt', exam: 'Direct' },
      { title: 'B.Ed → Teaching (TET/CTET)', salary: '₹3-7 LPA + pension', exam: 'B.Ed CET + TET' },
      { title: 'UPSC / KPSC (Civil Services)', salary: '₹56,000+/month + IAS/IPS perks', exam: 'UPSC CSE / KAS' }
    ]
  };

  const govtJobs = [
    { job: 'Indian Railways (Group D, NTPC)', salary: '₹18,000-35,000/month', exam: 'RRB' },
    { job: 'Karnataka Police (PSI, Constable)', salary: '₹23,500-40,000/month', exam: 'KSP' },
    { job: 'Indian Army / Air Force / Navy', salary: '₹25,000+/month', exam: 'Agniveer / NDA / Airmen' },
    { job: 'SSC CHSL / GD / MTS', salary: '₹19,000-35,000/month', exam: 'SSC' },
    { job: 'Karnataka State Govt clerks', salary: '₹21,000-40,000/month', exam: 'KPSC Group C' }
  ];

  const scholarships = [
    { title: 'Post-Matric SC/ST Scholarship', benefit: 'Full fees + monthly stipend', eligibility: 'SC/ST students' },
    { title: 'OBC Post-Matric', benefit: '₹230-1,200/month + fees', eligibility: 'OBC, family income < ₹1L' },
    { title: 'Minority Scholarship (Pre/Post Matric)', benefit: '₹1,000-20,000/year', eligibility: 'Muslim, Christian, Sikh, Buddhist, Jain, Parsi' },
    { title: 'Vidyasiri (Karnataka)', benefit: 'Hostel + food free', eligibility: 'OBC/Min Karnataka students' },
    { title: 'Arivu (Karnataka Minority Loan)', benefit: 'Up to ₹1 lakh interest-free', eligibility: 'Karnataka minority students' },
    { title: 'Rajiv Gandhi Loan Scholarship', benefit: 'Up to ₹10 lakh', eligibility: 'Karnataka SC/ST/OBC' },
    { title: 'INSPIRE (Science)', benefit: '₹80,000/year', eligibility: 'Top 1% in 12th, taking pure science' }
  ];

  return (
    <div className="container after-12th-page animate-fade-in">
      <div className="page-header">
        <Sparkles size={48} className="header-icon text-cyan" />
        <h1 className="text-gold">What After 12th?</h1>
        <p className="subtitle">
          The universe of opportunities is bigger than you think. Pick your stream — explore degrees, govt jobs, and scholarships.
        </p>
      </div>

      <div className="tabs-container">
        {tabs.map((tab) => (
          <button 
            key={tab} 
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="degrees-grid">
        {degrees[activeTab]?.map((degree, idx) => (
          <div key={idx} className="degree-card glass-card">
            <h3>{degree.title}</h3>
            <div className="badges">
              <span className="badge salary-badge">💰 {degree.salary}</span>
              <span className="badge exam-badge">📄 {degree.exam}</span>
            </div>
            {degree.note && <p className="degree-note"><em>{degree.note}</em></p>}
            <button className="ask-mitra-link" onClick={() => navigate('/ask')}>
              <Bot size={14} /> Ask Mitra about this
            </button>
          </div>
        ))}
      </div>

      <section className="section-block">
        <h2 className="section-title text-cyan">
          <Briefcase size={24} /> Government Jobs After 12th
        </h2>
        <div className="table-responsive glass-panel">
          <table className="jobs-table">
            <thead>
              <tr>
                <th>Job</th>
                <th>Salary</th>
                <th>Exam</th>
              </tr>
            </thead>
            <tbody>
              {govtJobs.map((job, idx) => (
                <tr key={idx}>
                  <td>{job.job}</td>
                  <td>{job.salary}</td>
                  <td className="text-cyan">{job.exam}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title text-gold">
          <Award size={24} /> Scholarships You Can Apply For
        </h2>
        <div className="scholarships-grid">
          {scholarships.map((schol, idx) => (
            <a key={idx} href="https://scholarships.gov.in/" target="_blank" rel="noopener noreferrer" className="scholarship-card glass-card" style={{ textDecoration: 'none' }}>
              <div className="schol-header">
                <h3>{schol.title}</h3>
                <ExternalLink size={16} className="text-secondary hover-white" />
              </div>
              <p className="schol-benefit text-gold">{schol.benefit}</p>
              <p className="schol-eligibility">{schol.eligibility}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
