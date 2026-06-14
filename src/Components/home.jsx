

import { Link } from "react-router-dom";

const Logo = () => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="44" y="8" width="8" height="78" rx="2" fill="currentColor" />
    <path d="M52 18 L92 18 L80 32 L92 46 L52 46 Z" fill="currentColor" opacity="0.6" />
    <path d="M44 30 L4 30 L16 44 L4 58 L44 58 Z" fill="currentColor" />
    <circle cx="48" cy="84" r="13" fill="none" stroke="currentColor" strokeWidth="3" />
    <circle cx="48" cy="84" r="2.5" fill="currentColor" />
    <path d="M48 84 L56 74" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default function RoadmapBuilder() {
  return (
    <div className="rb-page">
      <style>{`
        .rb-page {
          --dark-brown:#3B2A1E;
          --brown:#5C4332;
          --brown-light:#7A5C45;
          --text:#2A2118;
          --text-muted:#7A6E63;
          --bg:#FFFFFF;
          --section-bg:#F7F4F1;
          --border:#E5DDD5;
          margin:0;padding:0;box-sizing:border-box;
          font-family:'Segoe UI',Tahoma,Arial,sans-serif;
          background:var(--bg);color:var(--text);line-height:1.6;
        }
        .rb-page *{box-sizing:border-box;}

        /* Header */
        .rb-header{
          display:flex;align-items:center;justify-content:space-between;
          padding:1rem 2rem;background:var(--brown);
          flex-wrap:wrap;gap:12px;
        }
        .rb-logo{display:flex;align-items:center;gap:10px;font-size:1.3rem;font-weight:600;color:#FFFFFF;text-decoration:none;}
        .rb-logo svg{height:30px;width:30px;display:block;}
        .rb-footer .rb-logo{color:#FFFFFF;justify-content:center;margin-bottom:1rem;}
        .rb-nav{display:flex;gap:28px;flex-wrap:wrap;}
        .rb-nav a{color:#F1E9E2;text-decoration:none;font-size:0.95rem;display:flex;align-items:center;gap:6px;transition:color .2s;}
        .rb-nav a i{font-size:1.1rem;}
        .rb-nav a:hover{color:var(--brown-light);}
        .rb-btn-signup{
          background:var(--dark-brown);color:#FFFFFF;border:none;
          padding:10px 22px;border-radius:6px;font-weight:600;cursor:pointer;
          font-size:0.9rem;display:flex;align-items:center;gap:6px;transition:background .2s;
          text-decoration:none;
        }
        .rb-btn-signup:hover{background:var(--brown-light);}

        /* Hero */
        .rb-hero{
          text-align:center;padding:5rem 2rem 4rem;
          background:linear-gradient(180deg, var(--section-bg) 0%, var(--bg) 100%);
        }
        .rb-badge{
          display:inline-flex;align-items:center;gap:8px;
          background:var(--brown-light);color:#FFFFFF;
          padding:6px 18px;border-radius:20px;font-size:0.85rem;margin-bottom:1.5rem;
          font-weight:500;
        }
        .rb-badge i{color:#FFFFFF;font-size:1.05rem;}
        .rb-hero h1{font-size:2.6rem;margin:0 0 0.75rem;color:var(--text);font-weight:700;letter-spacing:-0.5px;}
        .rb-hero h1 span{color:var(--brown);}
        .rb-hero p{max-width:600px;margin:0 auto 2rem;color:var(--text-muted);font-size:1.1rem;}

        .rb-btn-primary{
          background:var(--brown);color:#FFFFFF;border:none;
          padding:16px 38px;font-size:1.1rem;font-weight:700;border-radius:8px;
          cursor:pointer;transition:transform .15s, background .2s;
          box-shadow:0 6px 18px rgba(92,67,50,0.25);
          display:inline-flex;align-items:center;gap:10px;
        }
        .rb-btn-primary i{font-size:1.2rem;color:#FFFFFF;}
        .rb-btn-primary:hover{background:var(--brown-light);transform:translateY(-2px);}

        /* Stats */
        .rb-stats{display:flex;justify-content:center;gap:3rem;margin-top:3rem;flex-wrap:wrap;}
        .rb-stat{text-align:center;}
        .rb-stat .rb-num{font-size:1.8rem;font-weight:700;color:var(--brown);}
        .rb-stat .rb-label{font-size:0.85rem;color:var(--text-muted);display:flex;align-items:center;gap:6px;justify-content:center;margin-top:4px;}
        .rb-stat .rb-label i{color:var(--brown);}

        /* Sections */
        .rb-section{padding:3.5rem 2rem;max-width:1100px;margin:0 auto;}
        .rb-section-title{text-align:center;margin-bottom:2.5rem;}
        .rb-section-title .rb-tag{
          display:inline-flex;align-items:center;gap:6px;color:var(--brown);
          font-size:0.85rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin-bottom:0.5rem;
        }
        .rb-section-title h2{font-size:1.9rem;color:var(--text);font-weight:700;margin:0;}

        /* How it works */
        .rb-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.5rem;}
        .rb-step{
          background:var(--section-bg);border:1px solid var(--border);
          border-radius:12px;padding:1.75rem 1.5rem;text-align:center;
          transition:border-color .2s, transform .2s;
          position:relative;
        }
        .rb-step:hover{border-color:var(--brown);transform:translateY(-3px);}
        .rb-step-num{
          position:absolute;top:14px;right:14px;font-size:0.75rem;font-weight:700;
          color:var(--brown);background:#FFFFFF;border:1px solid var(--border);
          width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;
        }
        .rb-step .rb-icon{
          width:56px;height:56px;border-radius:14px;background:#FFFFFF;border:1px solid var(--border);
          display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;
          font-size:1.7rem;
        }
        .rb-step h3{font-size:1.05rem;margin:0 0 0.4rem;font-weight:600;}
        .rb-step p{color:var(--text-muted);font-size:0.9rem;margin:0;}

        /* Roadmaps */
        .rb-roadmaps{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:1.5rem;}
        .rb-card{
          background:#FFFFFF;border:1px solid var(--border);
          border-radius:12px;padding:1.5rem;transition:transform .2s,border-color .2s,box-shadow .2s;
        }
        .rb-card:hover{transform:translateY(-4px);border-color:var(--brown);box-shadow:0 8px 20px rgba(59,42,30,0.08);}
        .rb-card .rb-icon{
          width:46px;height:46px;border-radius:10px;background:var(--section-bg);
          display:flex;align-items:center;justify-content:center;margin-bottom:1rem;
          font-size:1.4rem;
        }
        .rb-card h3{font-size:1.1rem;margin:0 0 6px;font-weight:600;}
        .rb-card .rb-meta{color:var(--text-muted);font-size:0.85rem;margin-bottom:1.25rem;display:flex;align-items:center;gap:6px;}
        .rb-card .rb-meta i{font-size:1rem;color:var(--brown);}
        .rb-btn-view{
          width:100%;background:transparent;color:var(--brown);
          border:1px solid var(--brown);padding:9px;border-radius:6px;
          cursor:pointer;font-size:0.9rem;font-weight:600;transition:background .2s,color .2s;
          display:flex;align-items:center;justify-content:center;gap:6px;
          text-decoration:none;
        }
        .rb-btn-view i{font-size:1rem;}
        .rb-btn-view:hover{background:var(--brown);color:#FFFFFF;}

        /* CTA */
        .rb-cta{
          background:var(--brown);border-radius:16px;padding:3rem 2rem;text-align:center;color:#FFFFFF;
        }
        .rb-cta > i{font-size:2rem;color:#FFFFFF;margin-bottom:0.75rem;display:inline-block;}
        .rb-cta h2{font-size:1.6rem;margin:0 0 0.5rem;font-weight:700;}
        .rb-cta p{color:#E6DCD2;margin:0 0 1.5rem;}
        .rb-cta .rb-btn-primary{background:var(--dark-brown);}
        .rb-cta .rb-btn-primary:hover{background:var(--brown-light);}

        /* Footer */
        .rb-footer{
          background:var(--dark-brown);text-align:center;padding:2.5rem 2rem;margin-top:2rem;
        }
        .rb-footer p.rb-tag{color:#C9BDB2;font-size:0.9rem;margin:0 0 1.25rem;}
        .rb-footer .rb-links{display:flex;gap:24px;justify-content:center;flex-wrap:wrap;font-size:0.85rem;margin-bottom:1.25rem;}
        .rb-footer .rb-links a{color:#D8CFC6;text-decoration:none;display:flex;align-items:center;gap:6px;transition:color .2s;}
        .rb-footer .rb-links a i{font-size:1rem;}
        .rb-footer .rb-links a:hover{color:var(--brown-light);}
        .rb-footer .rb-copyright{color:#9C8E81;font-size:0.8rem;border-top:1px solid #5C4332;padding-top:1.25rem;}
      `}</style>

      {/* Header */}
      <header className="rb-header">
        <Link to="/" className="rb-logo">
          <Logo />
          Roadmap Builder
        </Link>
        <nav className="rb-nav">
          <a href="#"><i className="ti ti-home"></i> Home</a>
          <a href="#"><i className="ti ti-map-2"></i> Paths</a>
          <a href="#"><i className="ti ti-info-circle"></i> About</a>
        </nav>
        <Link to="/signup" className="rb-btn-signup"><i className="ti ti-user-plus"></i> Sign up</Link>
      </header>

      {/* Hero */}
      <div className="rb-hero">
        <div className="rb-badge"><i className="ti ti-sparkles"></i> Career Roadmap Builder</div>
        <h1>Plan Your <span>Career Path</span>,<br />Step by Step</h1>
        <p>A smart tool that builds your personalized roadmap from where you are today to your dream career, based on your current skills and available time.</p>
        <button className="rb-btn-primary"><i className="ti ti-map-2"></i> Build My Roadmap</button>

        <div className="rb-stats">
          <div className="rb-stat">
            <div className="rb-num">1,200+</div>
            <div className="rb-label"><i className="ti ti-route"></i> Roadmaps</div>
          </div>
          <div className="rb-stat">
            <div className="rb-num">85,000+</div>
            <div className="rb-label"><i className="ti ti-users"></i> Learners</div>
          </div>
          <div className="rb-stat">
            <div className="rb-num">98%</div>
            <div className="rb-label"><i className="ti ti-star"></i> Satisfaction</div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <section className="rb-section">
        <div className="rb-section-title">
          <div className="rb-tag"><i className="ti ti-bolt"></i> Process</div>
          <h2>How It Works</h2>
        </div>
        <div className="rb-steps">
          <div className="rb-step">
            <div className="rb-step-num">1</div>
            <div className="rb-icon">🎯</div>
            <h3>Set Your Goal</h3>
            <p>Choose the job role or field you're aiming for.</p>
          </div>
          <div className="rb-step">
            <div className="rb-step-num">2</div>
            <div className="rb-icon">📋</div>
            <h3>Assess Your Skills</h3>
            <p>Tell us what you already know and what you need to learn.</p>
          </div>
          <div className="rb-step">
            <div className="rb-step-num">3</div>
            <div className="rb-icon">🗺️</div>
            <h3>Get Your Roadmap</h3>
            <p>Receive an ordered plan with suggested learning resources.</p>
          </div>
        </div>
      </section>

      {/* Popular Roadmaps */}
      <section className="rb-section">
        <div className="rb-section-title">
          <div className="rb-tag"><i className="ti ti-flame"></i> Trending</div>
          <h2>Popular Career Paths</h2>
        </div>
        <div className="rb-roadmaps">

          <div className="rb-card">
            <div className="rb-icon">💻</div>
            <h3>Full-Stack Web Developer</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 8-12 months · 24 skills</div>
            <Link to="/roadmap/full-stack" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

          <div className="rb-card">
            <div className="rb-icon">📊</div>
            <h3>Data Analyst</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 6-9 months · 18 skills</div>
            <Link to="/roadmap/data-analyst" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

          <div className="rb-card">
            <div className="rb-icon">🧠</div>
            <h3>AI Engineer</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 10-14 months · 22 skills</div>
            <Link to="/roadmap/ai-engineer" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

          <div className="rb-card">
            <div className="rb-icon">🎨</div>
            <h3>UI/UX Designer</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 5-8 months · 15 skills</div>
            <Link to="/roadmap/ui-ux-designer" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

          <div className="rb-card">
            <div className="rb-icon">🛡️</div>
            <h3>Cybersecurity Specialist</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 9-12 months · 20 skills</div>
            <Link to="/roadmap/cybersecurity" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

          <div className="rb-card">
            <div className="rb-icon">☁️</div>
            <h3>DevOps / Cloud Engineer</h3>
            <div className="rb-meta"><i className="ti ti-clock"></i> 8-10 months · 19 skills</div>
            <Link to="/roadmap/devops-cloud" className="rb-btn-view"><i className="ti ti-arrow-right"></i> View Path</Link>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="rb-section">
        <div className="rb-cta">
          <i className="ti ti-rocket"></i>
          <h2>Ready to start your journey?</h2>
          <p>Build your personalized roadmap in less than 2 minutes.</p>
          <button className="rb-btn-primary"><i className="ti ti-map-2"></i> Build My Roadmap</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="rb-footer">
        <div className="rb-logo">
          <Logo />
          Roadmap Builder
        </div>
        <p className="rb-tag">Plan your career path, step by step.</p>
        <div className="rb-links">
          <a href="#"><i className="ti ti-shield"></i> Privacy Policy</a>
          <a href="#"><i className="ti ti-file-text"></i> Terms</a>
          <a href="#"><i className="ti ti-mail"></i> Contact Us</a>
        </div>
        <div className="rb-copyright">© 2026 Roadmap Builder. All rights reserved.</div>
      </footer>
    </div>
  );
}