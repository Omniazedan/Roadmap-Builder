import { useState } from "react";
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

export default function SignUp() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="su-page">
      <style>{`
        .su-page {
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
        .su-page *{box-sizing:border-box;}

        /* Header */
        .su-header{
          display:flex;align-items:center;padding:1rem 2rem;background:var(--brown);
        }
        .su-logo{display:flex;align-items:center;gap:10px;font-size:1.3rem;font-weight:600;color:#FFFFFF;text-decoration:none;}
        .su-logo svg{height:30px;width:30px;display:block;}

        /* Container */
        .su-wrap{
          min-height:calc(100vh - 64px);
          display:flex;align-items:center;justify-content:center;
          padding:2.5rem 1.5rem;
          background:linear-gradient(180deg, var(--section-bg) 0%, var(--bg) 100%);
        }
        .su-card{
          width:100%;max-width:420px;
          background:#FFFFFF;border:1px solid var(--border);border-radius:14px;
          padding:2.25rem 2rem;box-shadow:0 8px 24px rgba(59,42,30,0.06);
        }
        .su-icon{
          width:56px;height:56px;border-radius:14px;background:var(--section-bg);border:1px solid var(--border);
          display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;
          font-size:1.6rem;color:var(--brown);
        }
        .su-icon svg{height:30px;width:30px;display:block;}
        .su-card h1{text-align:center;font-size:1.6rem;font-weight:700;margin:0 0 0.4rem;}
        .su-card p.su-sub{text-align:center;color:var(--text-muted);font-size:0.92rem;margin:0 0 1.75rem;}

        .su-field{margin-bottom:1.1rem;}
        .su-field label{
          display:block;font-size:0.88rem;font-weight:600;margin-bottom:6px;color:var(--text);
        }
        .su-input-wrap{
          display:flex;align-items:center;gap:8px;
          border:1px solid var(--border);border-radius:8px;padding:0 12px;
          transition:border-color .2s;background:#FFFFFF;
        }
        .su-input-wrap:focus-within{border-color:var(--brown);}
        .su-input-wrap i{color:var(--brown);font-size:1.05rem;}
        .su-input-wrap input{
          flex:1;border:none;outline:none;padding:11px 0;font-size:0.95rem;
          background:transparent;color:var(--text);font-family:inherit;
        }
        .su-toggle-pass{
          cursor:pointer;color:var(--text-muted);font-size:1.05rem;background:none;border:none;padding:0;display:flex;
        }
        .su-toggle-pass:hover{color:var(--brown);}

        .su-error{
          background:#FCEDEA;border:1px solid #F2C2B6;color:#A6402C;
          border-radius:8px;padding:0.7rem 1rem;font-size:0.88rem;margin-bottom:1.1rem;
          display:flex;align-items:center;gap:8px;
        }
        .su-success{
          background:#F0F7F1;border:1px solid #BFE0C8;color:#3F7A4E;
          border-radius:8px;padding:0.9rem 1rem;font-size:0.92rem;margin-bottom:1.1rem;
          display:flex;align-items:center;gap:8px;font-weight:600;
        }

        .su-btn{
          width:100%;background:var(--brown);color:#FFFFFF;border:none;
          padding:13px;font-size:1rem;font-weight:700;border-radius:8px;
          cursor:pointer;transition:background .2s, transform .15s;
          display:flex;align-items:center;justify-content:center;gap:8px;
          margin-top:0.5rem;
        }
        .su-btn:hover{background:var(--brown-light);transform:translateY(-1px);}

        .su-divider{
          display:flex;align-items:center;gap:10px;margin:1.5rem 0;
          color:var(--text-muted);font-size:0.85rem;
        }
        .su-divider::before, .su-divider::after{
          content:"";flex:1;height:1px;background:var(--border);
        }

        .su-footer-text{
          text-align:center;font-size:0.9rem;color:var(--text-muted);
        }
        .su-footer-text a{color:var(--brown);font-weight:600;text-decoration:none;}
        .su-footer-text a:hover{text-decoration:underline;}

        .su-hint{font-size:0.78rem;color:var(--text-muted);margin-top:6px;}
      `}</style>

      {/* Header */}
      <header className="su-header">
        <Link to="/" className="su-logo">
          <Logo />
          Roadmap Builder
        </Link>
      </header>

      {/* Sign up form */}
      <div className="su-wrap">
        <div className="su-card">
          <div className="su-icon"><Logo /></div>
          <h1>Create your account</h1>
          <p className="su-sub">Start building your personalized career roadmap.</p>

          {success ? (
            <div className="su-success">
              <i className="ti ti-circle-check"></i>
              Account created successfully! You can now sign in.
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="su-error">
                  <i className="ti ti-alert-circle"></i>
                  {error}
                </div>
              )}

              <div className="su-field">
                <label htmlFor="name">Full Name</label>
                <div className="su-input-wrap">
                  <i className="ti ti-user"></i>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="su-field">
                <label htmlFor="email">Email Address</label>
                <div className="su-input-wrap">
                  <i className="ti ti-mail"></i>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="su-field">
                <label htmlFor="password">Password</label>
                <PasswordInput
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="At least 6 characters"
                />
                <div className="su-hint">Use 6 or more characters.</div>
              </div>

              <div className="su-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <PasswordInput
                  id="confirmPassword"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                />
              </div>

              <button type="submit" className="su-btn">
                <i className="ti ti-user-plus"></i> Create Account
              </button>
            </form>
          )}

          <div className="su-divider">or</div>
          <p className="su-footer-text">
            Already have an account? <Link to="/">Back to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function PasswordInput({ id, name, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="su-input-wrap">
      <i className="ti ti-lock"></i>
      <input
        type={show ? "text" : "password"}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <button
        type="button"
        className="su-toggle-pass"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
      >
        <i className={`ti ${show ? "ti-eye-off" : "ti-eye"}`}></i>
      </button>
    </div>
  );
}