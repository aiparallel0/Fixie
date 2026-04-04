import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function LoginForm() {
  const { login, isLoggingIn, loginError } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {loginError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          Invalid email or password. Please try again.
        </div>
      )}

      <div>
        <label className="label">Email address</label>
        <input type="email" className="input" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com" required />
      </div>

      <div>
        <label className="label">Password</label>
        <input type="password" className="input" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="••••••••" required minLength={8} />
      </div>

      <button type="submit" disabled={isLoggingIn} className="w-full btn-primary disabled:opacity-50">
        {isLoggingIn ? 'Signing in...' : 'Sign In'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <Link to="/auth/register" className="text-blue-600 hover:underline font-medium">
          Create one
        </Link>
      </p>
    </form>
  );
}
