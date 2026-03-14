import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Login submitted. Next step: connect this page to Neon database.");
    console.log(formData);
  }

  return (
    <section className="page">
      <div className="container auth-wrapper">
        <div className="auth-card">
          <p className="eyebrow">Staff Access</p>
          <h1>Login</h1>
          <p>Owner and managers can securely access the restaurant dashboard.</p>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="gold-button full-width">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}