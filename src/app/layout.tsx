import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/layout/Providers';

export const metadata: Metadata = {
  title: 'Learnova — Learn Smarter. Understand Better. Grow Faster.',
  description: 'A personalized AI-powered learning ecosystem for college students. Track progress, attend sessions, take quizzes, and grow with intelligent recommendations.',
  keywords: ['learning', 'education', 'college', 'AI', 'personalized learning', 'EdTech'],
  authors: [{ name: 'Learnova' }],
  openGraph: {
    title: 'Learnova — AI-Powered Learning Platform',
    description: 'Learn Smarter. Understand Better. Grow Faster.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
