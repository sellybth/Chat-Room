import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail]     = useState('');
  const [pass, setPass]       = useState('');
  const [show, setShow]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !pass) { setErr('Please fill in all fields.'); return; }
    setErr('');
    setLoading(true);
    // Simulate brief loading then go to chat
    setTimeout(() => navigate('/chat'), 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-blob auth-blob--1" />
      <div className="auth-blob auth-blob--2" />
      <div className="auth-blob auth-blob--3" />

      <div className="auth-card animate-scaleIn">
        <div className="auth-logo">
          <span>blab<em>ber</em></span>
          <p>say something worth saying</p>
        </div>

        <h2 className="auth-heading">Welcome back</h2>
        <p className="auth-desc">Sign in to continue blabbing</p>

        {err && <div className="auth-error animate-fadeUp">{err}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Email</label>
            <div className="auth-input-wrap">
              <Mail size={14} className="auth-icon" />
              <input type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="auth-field">
            <div className="auth-label-row">
              <label>Password</label>
              <button type="button" className="auth-forgot">Forgot?</button>
            </div>
            <div className="auth-input-wrap">
              <Lock size={14} className="auth-icon" />
              <input type={show ? 'text' : 'password'} placeholder="••••••••"
                value={pass} onChange={e => setPass(e.target.value)} />
              <button type="button" className="auth-eye" onClick={() => setShow(s => !s)}>
                {show ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button className={`auth-btn ${loading ? 'auth-btn--loading' : ''}`} type="submit" disabled={loading}>
            {loading
              ? <span className="auth-spinner" />
              : <><span>Sign In</span><ArrowRight size={15} /></>
            }
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <p className="auth-switch">
          No account? <Link to="/signup">Create one →</Link>
        </p>
      </div>
    </div>
  );
}
