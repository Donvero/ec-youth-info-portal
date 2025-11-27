
'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn('credentials', { email, password, redirect: false });
    if (res?.ok) router.push('/');
    else setError('Invalid credentials');
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-surface-900">Sign In</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input w-full" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input w-full" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="btn-primary w-full" type="submit">Sign In</button>
      </form>
      <div className="text-sm text-surface-500 space-y-1">
        <p className="font-medium text-surface-700">Demo Accounts:</p>
        <p>Youth: <code className="bg-surface-100 px-1 rounded">thando@demo.com</code> / <code className="bg-surface-100 px-1 rounded">password123</code></p>
        <p>Admin: <code className="bg-surface-100 px-1 rounded">admin@demo.local</code> / <code className="bg-surface-100 px-1 rounded">demo123</code></p>
      </div>
    </div>
  );
}
