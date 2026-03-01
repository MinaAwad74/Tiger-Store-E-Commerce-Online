import { useState } from "react";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())             errs.name    = "Full name is required.";
    if (!form.email.includes("@"))     errs.email   = "Enter a valid email.";
    if (form.password.length < 8)      errs.password = "Password must be at least 8 characters.";
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1600);
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8)            s++;
    if (/[A-Z]/.test(p))          s++;
    if (/[0-9]/.test(p))          s++;
    if (/[^A-Za-z0-9]/.test(p))   s++;
    return s;
  })();
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];
  const strengthColor = ["", "#ef4444", "#f59e0b", "#10b981", "#1a8cff"][strength];

  return (
    <div className="auth-page">
      {/* Background orbs */}
      <div className="auth-orb orb-a" />
      <div className="auth-orb orb-b" />
      <div className="auth-orb orb-c" />

      <div className="auth-split">
        {/* ── Left brand panel ── */}
        <div className="auth-brand">
          <div className="brand-inner">
            <div className="brand-logo">
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">Tiger<span>Store</span></span>
            </div>
            <h2 className="brand-headline">Join millions of<br />happy shoppers.</h2>
            <p className="brand-sub">Create your account and unlock exclusive deals, fast checkout, and order tracking.</p>
            <div className="brand-perks">
              {["🎁 Exclusive member discounts", "🚀 Free shipping on first order", "🔒 Secure & private shopping", "📦 Real-time order tracking"].map(p => (
                <div className="perk-row" key={p}><span>{p}</span></div>
              ))}
            </div>
            <div className="brand-dots">
              <span className="dot active" /><span className="dot" /><span className="dot" />
            </div>
          </div>
        </div>

        {/* ── Right form panel ── */}
        <div className="auth-form-panel">
          <div className="auth-card">
            {done ? (
              <div className="success-state">
                <div className="success-ring">
                  <span className="success-check">✓</span>
                </div>
                <h2>You're in! 🎉</h2>
                <p>Your account has been created successfully. Welcome to RedaStore!</p>
                <a href="/login" className="btn-auth">Go to Login</a>
              </div>
            ) : (
              <>
                <div className="auth-card-head">
                  <h1 className="auth-title">Create Account</h1>
                  <p className="auth-sub">Already have an account? <a href="/login" className="auth-link">Sign in</a></p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className={`auth-field ${errors.name ? "has-error" : ""}`}>
                    <label>Full Name <span className="req">*</span></label>
                    <div className="input-wrap">
                      <span className="input-icon">👤</span>
                      <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} autoComplete="name" />
                    </div>
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className={`auth-field ${errors.email ? "has-error" : ""}`}>
                    <label>Email Address <span className="req">*</span></label>
                    <div className="input-wrap">
                      <span className="input-icon">✉️</span>
                      <input type="email" name="email" placeholder="john@example.com" value={form.email} onChange={handleChange} autoComplete="email" />
                    </div>
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  {/* Password */}
                  <div className={`auth-field ${errors.password ? "has-error" : ""}`}>
                    <label>Password <span className="req">*</span></label>
                    <div className="input-wrap">
                      <span className="input-icon">🔒</span>
                      <input type={showPass ? "text" : "password"} name="password" placeholder="Min. 8 characters" value={form.password} onChange={handleChange} autoComplete="new-password" />
                      <button type="button" className="toggle-pass" onClick={() => setShowPass(v => !v)}>{showPass ? "🙈" : "👁️"}</button>
                    </div>
                    {form.password && (
                      <div className="strength-bar">
                        <div className="strength-track">
                          {[1,2,3,4].map(i => (
                            <div key={i} className="strength-seg" style={{ background: i <= strength ? strengthColor : "#e5e7eb" }} />
                          ))}
                        </div>
                        <span className="strength-label" style={{ color: strengthColor }}>{strengthLabel}</span>
                      </div>
                    )}
                    {errors.password && <span className="field-error">{errors.password}</span>}
                  </div>

                  {/* Confirm */}
                  <div className={`auth-field ${errors.confirm ? "has-error" : ""}`}>
                    <label>Confirm Password <span className="req">*</span></label>
                    <div className="input-wrap">
                      <span className="input-icon">🔒</span>
                      <input type={showConfirm ? "text" : "password"} name="confirm" placeholder="Repeat password" value={form.confirm} onChange={handleChange} autoComplete="new-password" />
                      <button type="button" className="toggle-pass" onClick={() => setShowConfirm(v => !v)}>{showConfirm ? "🙈" : "👁️"}</button>
                    </div>
                    {errors.confirm && <span className="field-error">{errors.confirm}</span>}
                  </div>

                  <p className="terms-note">By creating an account, you agree to our <a href="#" className="auth-link">Terms of Service</a> and <a href="#" className="auth-link">Privacy Policy</a>.</p>

                  <button type="submit" className="btn-auth" disabled={loading}>
                    {loading ? <><span className="spin" /> Creating account…</> : <>Create Account <span className="btn-arr">→</span></>}
                  </button>

                  <div className="divider"><span>or continue with</span></div>

                  <div className="social-auth">
                    <button type="button" className="social-btn"><span>G</span> Google</button>
                    <button type="button" className="social-btn"><span>f</span> Facebook</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}