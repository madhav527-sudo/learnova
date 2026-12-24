import Link from 'next/link';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <div className={styles.container}>
      <div className={styles.orbs}></div>
      <header className={styles.header}>
        <div className={styles.logo}>Learnova</div>
        <nav className={styles.nav}>
          <Link href='/login' className={styles.loginLink}>Login</Link>
          <Link href='/register'><Button variant='primary'>Get Started Free</Button></Link>
        </nav>
      </header>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Learn Smarter. <span className={styles.gradientText}>Understand Better.</span> Grow Faster.</h1>
          <p className={styles.subtitle}>The AI-powered learning platform that adapts to you.</p>
          <div className={styles.cta}>
            <Link href='/register'><Button variant='primary' size='lg'>Get Started Free</Button></Link>
            <a href='#features'><Button variant='secondary' size='lg'>View Features</Button></a>
          </div>
          <div className={styles.statsBar}>
            <div className={styles.stat}><span className={styles.statNum}>10K+</span> Students</div>
            <div className={styles.stat}><span className={styles.statNum}>500+</span> Sessions</div>
            <div className={styles.stat}><span className={styles.statNum}>95%</span> Satisfaction</div>
          </div>
        </section>
        <section id='features' className={styles.features}>
          {['AI Assistant', 'Smart Progress', 'Gamification', 'Personalized', 'Interactive Sessions', 'Analytics'].map((feature, i) => (
            <div key={i} className={styles.featureCard}>
              <h3>{feature}</h3>
              <p>Experience the power of {feature.toLowerCase()} tailored just for you.</p>
            </div>
          ))}
        </section>
      </main>
      <footer className={styles.footer}>
        <p>&copy; 2026 Learnova. All rights reserved.</p>
      </footer>
    </div>
  );
}
