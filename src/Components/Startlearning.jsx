
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import roadmaps from "./roadmapsData";
import learningResources from "./learningResources";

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

export default function StartLearning() {
  const { id } = useParams();
  const roadmap = roadmaps[id];
  const resources = learningResources[id];

  // Track completed skills: { "stageIndex-itemIndex": true/false }
  const [completed, setCompleted] = useState({});

  if (!roadmap || !resources) {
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

  const toggleItem = (key) => {
    setCompleted((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalSkills = resources.reduce((sum, stage) => sum + stage.items.length, 0);
  const doneSkills = Object.values(completed).filter(Boolean).length;
  const progressPercent = totalSkills > 0 ? Math.round((doneSkills / totalSkills) * 100) : 0;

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

        /* Hero / Progress */
        .sl-hero{
          text-align:center;padding:3rem 2rem 2.5rem;
          background:linear-gradient(180deg, var(--section-bg) 0%, var(--bg) 100%);
        }
        .sl-icon{
          width:72px;height:72px;border-radius:16px;background:#FFFFFF;border:1px solid var(--border);
          display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;
          font-size:2.2rem;
        }
        .sl-hero h1{font-size:2rem;margin:0 0 0.5rem;font-weight:700;}
        .sl-hero p{color:var(--text-muted);max-width:550px;margin:0 auto 1.5rem;font-size:1rem;}

        .sl-progress-wrap{max-width:500px;margin:0 auto;}
        .sl-progress-label{
          display:flex;justify-content:space-between;font-size:0.9rem;color:var(--brown);
          font-weight:600;margin-bottom:6px;
        }
        .sl-progress-bar{
          width:100%;height:10px;border-radius:6px;background:var(--border);overflow:hidden;
        }
        .sl-progress-fill{
          height:100%;background:var(--brown);border-radius:6px;
          transition:width .3s ease;
        }

        /* Timeline */
        .sl-section{padding:3rem 2rem;max-width:850px;margin:0 auto;}
        .sl-timeline{position:relative;}
        .sl-timeline::before{
          content:"";position:absolute;top:0;bottom:0;left:23px;width:2px;background:var(--border);
        }
        .sl-stage{position:relative;padding-left:64px;margin-bottom:2.5rem;}
        .sl-stage:last-child{margin-bottom:0;}
        .sl-stage-marker{
          position:absolute;left:0;top:0;width:48px;height:48px;border-radius:50%;
          background:var(--brown);color:#FFFFFF;display:flex;align-items:center;justify-content:center;
          font-weight:700;font-size:1.1rem;z-index:1;border:4px solid #FFFFFF;
          box-shadow:0 0 0 2px var(--border);
        }
        .sl-stage.sl-stage-done .sl-stage-marker{background:#3F7A4E;}
        .sl-stage-title{font-size:1.25rem;font-weight:700;margin:0 0 1rem;padding-top:8px;}
        .sl-skill-list{display:flex;flex-direction:column;gap:10px;}
        .sl-skill{
          display:flex;align-items:center;gap:12px;
          background:var(--section-bg);border:1px solid var(--border);border-radius:10px;
          padding:0.85rem 1rem;transition:border-color .2s, background .2s;
        }
        .sl-skill.sl-done{
          background:#F0F7F1;border-color:#BFE0C8;
        }
        .sl-checkbox{
          width:22px;height:22px;border-radius:6px;border:2px solid var(--border);
          background:#FFFFFF;flex-shrink:0;cursor:pointer;display:flex;align-items:center;justify-content:center;
          transition:background .2s, border-color .2s;
        }
        .sl-checkbox.sl-checked{background:#3F7A4E;border-color:#3F7A4E;color:#FFFFFF;}
        .sl-checkbox i{font-size:0.9rem;display:none;}
        .sl-checkbox.sl-checked i{display:block;}
        .sl-skill-info{flex:1;min-width:0;}
        .sl-skill-name{font-weight:600;font-size:0.95rem;}
        .sl-skill-name.sl-strike{text-decoration:line-through;color:var(--text-muted);}
        .sl-skill-source{font-size:0.8rem;color:var(--text-muted);margin-top:2px;}
        .sl-resource-link{
          flex-shrink:0;display:flex;align-items:center;gap:6px;
          color:var(--brown);text-decoration:none;font-size:0.85rem;font-weight:600;
          border:1px solid var(--brown);border-radius:6px;padding:6px 12px;transition:background .2s,color .2s;
        }
        .sl-resource-link:hover{background:var(--brown);color:#FFFFFF;}
        .sl-resource-link i{font-size:0.95rem;}

        @media (max-width: 600px){
          .sl-stage{padding-left:52px;}
          .sl-stage-marker{width:40px;height:40px;font-size:1rem;}
          .sl-timeline::before{left:19px;}
          .sl-skill{flex-wrap:wrap;}
          .sl-resource-link{margin-left:34px;}
        }
      `}</style>

      {/* Header */}
      <header className="rb-header">
        <Link to="/" className="rb-logo">
          <Logo />
          Roadmap Builder
        </Link>
        <Link to={`/roadmap/${id}`} className="rb-back">
          <i className="ti ti-arrow-left"></i> Back to Roadmap
        </Link>
      </header>

      {/* Hero / Progress */}
      <div className="sl-hero">
        <div className="sl-icon">{roadmap.icon}</div>
        <h1>{roadmap.title} — Study Plan</h1>
        <p>Check off each skill as you complete it and follow the linked resources to study at your own pace.</p>

        <div className="sl-progress-wrap">
          <div className="sl-progress-label">
            <span>Progress</span>
            <span>{doneSkills} / {totalSkills} skills ({progressPercent}%)</span>
          </div>
          <div className="sl-progress-bar">
            <div className="sl-progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <section className="sl-section">
        <div className="sl-timeline">
          {resources.map((stage, sIndex) => {
            const stageDone = stage.items.every((_, iIndex) => completed[`${sIndex}-${iIndex}`]);
            return (
              <div className={`sl-stage ${stageDone ? "sl-stage-done" : ""}`} key={sIndex}>
                <div className="sl-stage-marker">
                  {stageDone ? <i className="ti ti-check"></i> : sIndex + 1}
                </div>
                <h3 className="sl-stage-title">{stage.title}</h3>
                <div className="sl-skill-list">
                  {stage.items.map((item, iIndex) => {
                    const key = `${sIndex}-${iIndex}`;
                    const isDone = !!completed[key];
                    return (
                      <div className={`sl-skill ${isDone ? "sl-done" : ""}`} key={iIndex}>
                        <div
                          className={`sl-checkbox ${isDone ? "sl-checked" : ""}`}
                          onClick={() => toggleItem(key)}
                          role="checkbox"
                          aria-checked={isDone}
                          tabIndex={0}
                          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") toggleItem(key); }}
                        >
                          <i className="ti ti-check"></i>
                        </div>
                        <div className="sl-skill-info">
                          <div className={`sl-skill-name ${isDone ? "sl-strike" : ""}`}>{item.skill}</div>
                          <div className="sl-skill-source">{item.source}</div>
                        </div>
                        <a className="sl-resource-link" href={item.link} target="_blank" rel="noopener noreferrer">
                          <i className="ti ti-external-link"></i> Study
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}