import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [form, setForm]       = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [done, setDone]         = useState(false);
  const [errors, setErrors]     = useState({});
  const [remember, setRemember] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.email.includes("@")) errs.email    = "Enter a valid email.";
    if (!form.password)            errs.password = "Password is required.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1600);
  };

  return (
    <div className="auth-page">
      <div className="auth-orb orb-a" />
      <div className="auth-orb orb-b" />
      <div className="auth-orb orb-c" />

      <div className="auth-split login-split">
        {/* ── Left brand panel ── */}
        <div className="auth-brand login-brand">
          <div className="brand-inner">
            <div className="brand-logo">
              <span className="logo-icon">🛍️</span>
              <span className="logo-text">Tiger<span>Store</span></span>
            </div>
            <h2 className="brand-headline">Welcome<br />back! 👋</h2>
            <p className="brand-sub">Sign in to access your orders, wishlist, and exclusive member deals.</p>
            <div className="brand-stats">
              <div className="stat-box"><div className="stat-num">50K+</div><div className="stat-lbl">Happy Customers</div></div>
              <div className="stat-box"><div className="stat-num">10K+</div><div className="stat-lbl">Products</div></div>
              <div className="stat-box"><div className="stat-num">99%</div><div className="stat-lbl">Satisfaction</div></div>
            </div>
            <div className="brand-dots">
              <span className="dot" /><span className="dot active" /><span className="dot" />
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
                <h2>Welcome back! 🎉</h2>
                <p>You have signed in successfully. Redirecting to your dashboard…</p>
                <a href="/" className="btn-auth">Go to Home</a>
              </div>
            ) : (
              <>
                <div className="auth-card-head">
                  <h1 className="auth-title">Sign In</h1>
                  <p className="auth-sub">Don't have an account? <a href="/register" className="auth-link">Create one</a></p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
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
                    <div className="label-row">
                      <label>Password <span className="req">*</span></label>
                      <a href="/forgot-password" className="auth-link forgot">Forgot password?</a>
                    </div>
                    <div className="input-wrap">
                      <span className="input-icon">🔒</span>
                      <input type={showPass ? "text" : "password"} name="password" placeholder="Enter your password" value={form.password} onChange={handleChange} autoComplete="current-password" />
                      <button type="button" className="toggle-pass" onClick={() => setShowPass(v => !v)}>{showPass ? "🙈" : "👁️"}</button>
                    </div>
                    {errors.password && <span className="field-error">{errors.password}</span>}
                  </div>

                  {/* Remember me */}
                  <div className="remember-row">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={remember} onChange={() => setRemember(r => !r)} />
                      <span className="custom-check">{remember ? "✓" : ""}</span>
                      Remember me for 30 days
                    </label>
                  </div>

                  <button type="submit" className="btn-auth" disabled={loading}>
                    {loading ? <><span className="spin" /> Signing in…</> : <>Sign In <span className="btn-arr">→</span></>}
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