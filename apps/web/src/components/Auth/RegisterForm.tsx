import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';

const ROLE_OPTIONS = [
  { value: UserRole.CUSTOMER, label: '👤 Customer', desc: 'I need gadgets repaired' },
  { value: UserRole.FIXER, label: '🔧 Fixer', desc: 'I repair gadgets independently' },
  { value: UserRole.SHOP_OWNER, label: '🏪 Shop Owner', desc: 'I own a repair shop' },
];

export default function RegisterForm() {
  const { register, isRegistering, registerError } = useAuth();
  const [form, setForm] = useState({
    email: '', password: '', firstName: '', lastName: '',
    phone: '', role: UserRole.CUSTOMER,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {registerError && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          Registration failed. Please try again.
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">First Name</label>
          <input className="input" value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            placeholder="John" required />
        </div>
        <div>
          <label className="label">Last Name</label>
          <input className="input" value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
            placeholder="Doe" required />
        </div>
      </div>

      <div>
        <label className="label">Email</label>
        <input type="email" className="input" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com" required />
      </div>

      <div>
        <label className="label">Password</label>
        <input type="password" className="input" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Min. 8 characters" required minLength={8} />
      </div>

      <div>
        <label className="label">Phone (optional)</label>
        <input type="tel" className="input" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="+1 (555) 000-0000" />
      </div>

      <div>
        <label className="label">I am a...</label>
        <div className="grid grid-cols-1 gap-2 mt-1">
          {ROLE_OPTIONS.map((opt) => (
            <label key={opt.value}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                form.role === opt.value ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
              }`}>
              <input type="radio" name="role" value={opt.value} checked={form.role === opt.value}
                onChange={() => setForm({ ...form, role: opt.value as UserRole })} className="sr-only" />
              <span className="font-medium text-sm">{opt.label}</span>
              <span className="text-xs text-gray-500">{opt.desc}</span>
            </label>
          ))}
        </div>
      </div>

      <button type="submit" disabled={isRegistering} className="w-full btn-primary disabled:opacity-50">
        {isRegistering ? 'Creating account...' : 'Create Account'}
      </button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to="/auth/login" className="text-blue-600 hover:underline font-medium">Sign in</Link>
      </p>
    </form>
  );
}
