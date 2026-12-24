import { Skeleton } from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
      <Skeleton height="48px" />
      <Skeleton height="160px" />
      <Skeleton height="240px" />
    </div>
  );
}
