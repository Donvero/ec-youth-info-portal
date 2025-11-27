
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'youth' | 'stakeholder'>('youth');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });
    if (res.ok) router.push('/login');
    else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Registration failed');
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-surface-900">Create Account</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input w-full" placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
        <input className="input w-full" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input w-full" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <select className="input w-full" value={role} onChange={e => setRole(e.target.value as any)}>
          <option value="youth">Youth</option>
          <option value="stakeholder">Stakeholder</option>
        </select>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="btn-primary w-full" type="submit">Register</button>
      </form>
    </div>
  );
}
