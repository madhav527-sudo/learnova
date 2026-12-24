'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid email or password');
        setLoading(false);
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError('Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.visual}>
        <div className={styles.branding}>
          <h1>Learnova</h1>
          <p>Welcome back to your personalized learning journey.</p>
        </div>
      </div>
      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Sign In</h2>
          <p className={styles.hint}>Demo: rahul@learnova.com / student123</p>
          {error && <div className={styles.error}>{error}</div>}
          <Input label='Email' type='email' required placeholder='Enter your email' value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label='Password' type='password' required placeholder='Enter your password' value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button variant='primary' type='submit' fullWidth isLoading={loading}>Sign In</Button>
          <p className={styles.registerLink}>Don't have an account? <a href='/register'>Register</a></p>
        </form>
      </div>
    </div>
  );
}
