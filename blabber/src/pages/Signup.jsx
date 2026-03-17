import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [pass, setPass]       = useState('');
  const [show, setShow]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !pass) { setErr('Please fill in all fields.'); return; }
    if (pass.length < 6) { setErr('Password must be at least 6 characters.'); return; }
    setErr('');
    setLoading(true);
    setTimeout(() => navigate('/chat'), 900);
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

        <h2 className="auth-heading">Create account</h2>
        <p className="auth-desc">Join the conversation today</p>

        {err && <div className="auth-error animate-fadeUp">{err}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label>Full Name</label>
            <div className="auth-input-wrap">
              <User size={14} className="auth-icon" />
              <input type="text" placeholder="Your name"
                value={name} onChange={e => setName(e.target.value)} />
            </div>
          </div>

          <div className="auth-field">
            <label>Email</label>
            <div className="auth-input-wrap">
              <Mail size={14} className="auth-icon" />
              <input type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="auth-input-wrap">
              <Lock size={14} className="auth-icon" />
              <input type={show ? 'text' : 'password'} placeholder="Min. 6 characters"
                value={pass} onChange={e => setPass(e.target.value)} />
              <button type="button" className="auth-eye" onClick={() => setShow(s => !s)}>
                {show ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button className={`auth-btn ${loading ? 'auth-btn--loading' : ''}`} type="submit" disabled={loading}>
            {loading
              ? <span className="auth-spinner" />
              : <><span>Create Account</span><ArrowRight size={15} /></>
            }
          </button>
        </form>

        <div className="auth-divider"><span>or</span></div>

        <p className="auth-switch">
          Already have an account? <Link to="/">Sign in →</Link>
        </p>
      </div>
    </div>
  );
}
