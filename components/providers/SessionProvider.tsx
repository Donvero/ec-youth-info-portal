
'use client';

import { SessionProvider as provider } from 'next-auth/react';

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  return <provider>{children}</provider>;
}
