import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ username: "", password: "", name: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (isRegister) {
      const res = await register({ username: form.username, password: form.password, name: form.name || form.username });
      if (res.success) {
        navigate("/home");
      } else {
        setError(res.message || "Registration failed");
      }
    } else {
      const res = await login(form.username, form.password);
      if (res.success) {
        navigate("/home");
      } else {
        setError(res.message || "Login failed");
      }
    }
  };

  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: 420 }}>
        <h3 className="mb-3">{isRegister ? "Register" : "Sign In"}</h3>
        <form onSubmit={handleSubmit} className="card p-4">
          {isRegister && (
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input name="name" value={form.name} onChange={onChange} className="form-control" />
            </div>
          )}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input name="username" value={form.username} onChange={onChange} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input name="password" type="password" value={form.password} onChange={onChange} className="form-control" />
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">{isRegister ? "Register" : "Sign In"}</button>
            <button type="button" onClick={() => setIsRegister(prev => !prev)} className="btn btn-link">
              {isRegister ? "Have an account? Sign in" : "No account? Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
