import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [isSignup, setSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSignup) await signup(form.name, form.email, form.password);
    else await login(form.email, form.password);
    navigate('/dashboard');
  }

  return (
    <main className="panel">
      <h1>Talesync – Every Voice Matters</h1>
      <form onSubmit={handleSubmit}>
        {isSignup && <input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="primary">{isSignup ? 'Signup' : 'Login'}</button>
      </form>
      <button className="link" onClick={() => setSignup((v) => !v)}>{isSignup ? 'Already have an account?' : 'Create an account'}</button>
    </main>
  );
}
