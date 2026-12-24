'use client';
import { Button } from '@/components/ui/Button';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '2rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', margin: 0 }}>Something went wrong</h1>
      <p style={{ opacity: 0.75, maxWidth: '420px' }}>An unexpected error occurred while loading this page.</p>
      <Button variant="primary" onClick={() => reset()}>Try Again</Button>
    </div>
  );
}
