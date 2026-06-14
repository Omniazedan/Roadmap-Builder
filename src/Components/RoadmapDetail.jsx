
import { useParams, Link } from "react-router-dom";
import roadmaps from "./roadmapsData";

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

export default function RoadmapDetail() {
  const { id } = useParams();
  const roadmap = roadmaps[id];

  if (!roadmap) {
    return (
      <div className="rb-page rb-notfound">
        <style>{`
          .rb-notfound{
            min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;
            font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#2A2118;text-align:center;gap:1rem;
          }
          .rb-notfound a{
            background:#5C4332;color:#FFFFFF;padding:12px 28px;border-radius:8px;
            text-decoration:none;font-weight:600;
          }
        `}</style>
        <h2>Roadmap not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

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
          min-height:100vh;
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
        .rb-back{
          color:#F1E9E2;text-decoration:none;font-size:0.95rem;
          display:flex;align-items:center;gap:6px;transition:color .2s;
        }
        .rb-back:hover{color:var(--brown-light);}

        /* Hero */
        .rb-detail-hero{
          text-align:center;padding:3.5rem 2rem 3rem;
          background:linear-gradient(180deg, var(--section-bg) 0%, var(--bg) 100%);
        }
        .rb-detail-icon{
          width:80px;height:80px;border-radius:18px;background:#FFFFFF;border:1px solid var(--border);
          display:flex;align-items:center;justify-content:center;margin:0 auto 1.25rem;
          font-size:2.5rem;
        }
        .rb-detail-hero h1{font-size:2.2rem;margin:0 0 0.75rem;font-weight:700;}
        .rb-detail-hero p{max-width:600px;margin:0 auto 1.5rem;color:var(--text-muted);font-size:1.05rem;}
        .rb-detail-meta{
          display:flex;justify-content:center;gap:2.5rem;flex-wrap:wrap;
        }
        .rb-detail-meta .rb-meta-item{
          display:flex;align-items:center;gap:8px;font-size:0.95rem;color:var(--brown);font-weight:600;
        }
        .rb-detail-meta .rb-meta-item i{font-size:1.2rem;}

        /* Stages */
        .rb-section{padding:3rem 2rem;max-width:900px;margin:0 auto;}
        .rb-stage{
          margin-bottom:2rem;
        }
        .rb-stage-header{
          display:flex;align-items:center;gap:12px;margin-bottom:1rem;
        }
        .rb-stage-num{
          width:36px;height:36px;border-radius:50%;background:var(--brown);color:#FFFFFF;
          display:flex;align-items:center;justify-content:center;font-weight:700;flex-shrink:0;
        }
        .rb-stage-header h3{font-size:1.25rem;font-weight:700;margin:0;}
        .rb-stage-items{
          display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;
          padding-left:48px;
        }
        .rb-stage-item{
          background:var(--section-bg);border:1px solid var(--border);border-radius:8px;
          padding:0.85rem 1rem;display:flex;align-items:center;gap:10px;
          font-size:0.95rem;transition:border-color .2s;
        }
        .rb-stage-item:hover{border-color:var(--brown);}
        .rb-stage-item i{color:var(--brown);font-size:1.1rem;flex-shrink:0;}

        /* CTA */
        .rb-cta{
          background:var(--brown);border-radius:16px;padding:2.5rem 2rem;text-align:center;color:#FFFFFF;
          margin:1rem 2rem 3rem;max-width:900px;margin-left:auto;margin-right:auto;
        }
        .rb-cta i{font-size:1.8rem;margin-bottom:0.5rem;display:inline-block;}
        .rb-cta h2{font-size:1.4rem;margin:0 0 0.5rem;font-weight:700;}
        .rb-cta p{color:#E6DCD2;margin:0 0 1.25rem;}
        .rb-btn-primary{
          background:var(--dark-brown);color:#FFFFFF;border:none;
          padding:14px 32px;font-size:1rem;font-weight:700;border-radius:8px;
          cursor:pointer;display:inline-flex;align-items:center;gap:10px;
          transition:background .2s, transform .15s;
          text-decoration:none;
        }
        .rb-btn-primary:hover{background:var(--brown-light);transform:translateY(-2px);}

        @media (max-width: 600px){
          .rb-stage-items{padding-left:0;}
        }
      `}</style>

      {/* Header */}
      <header className="rb-header">
        <Link to="/" className="rb-logo">
          <Logo />
          Roadmap Builder
        </Link>
        <Link to="/" className="rb-back">
          <i className="ti ti-arrow-left"></i> Back to Home
        </Link>
      </header>

      {/* Hero */}
      <div className="rb-detail-hero">
        <div className="rb-detail-icon">{roadmap.icon}</div>
        <h1>{roadmap.title}</h1>
        <p>{roadmap.description}</p>
        <div className="rb-detail-meta">
          <div className="rb-meta-item"><i className="ti ti-clock"></i> {roadmap.duration}</div>
          <div className="rb-meta-item"><i className="ti ti-list-check"></i> {roadmap.skillsCount} skills</div>
        </div>
      </div>

      {/* Stages */}
      <section className="rb-section">
        {roadmap.stages.map((stage, index) => (
          <div className="rb-stage" key={index}>
            <div className="rb-stage-header">
              <div className="rb-stage-num">{index + 1}</div>
              <h3>{stage.title}</h3>
            </div>
            <div className="rb-stage-items">
              {stage.items.map((item, i) => (
                <div className="rb-stage-item" key={i}>
                  <i className="ti ti-circle-check"></i> {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <div className="rb-cta">
        <i className="ti ti-rocket"></i>
        <h2>Ready to get started?</h2>
        <p>Begin your journey toward becoming a {roadmap.title}.</p>
        <Link to={`/roadmap/${id}/learn`} className="rb-btn-primary"><i className="ti ti-player-play"></i> Start Learning</Link>
      </div>
    </div>
  );
}