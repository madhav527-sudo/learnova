'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import styles from './page.module.css';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Registration failed');
      }

      // Automatically sign in the user after successful registration
      const signInRes = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (signInRes?.error) {
        throw new Error('Could not sign in automatically. Please log in.');
      }

      if (role === 'STUDENT') {
        router.push('/onboarding');
      } else if (role === 'TEACHER') {
        router.push('/teacher');
      } else {
        router.push('/dashboard');
      }
      
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Create Account</h2>
          {error && <div className={styles.error}>{error}</div>}
          <Input label='Name' required placeholder='Your name' value={name} onChange={e => setName(e.target.value)} />
          <Input label='Email' type='email' required placeholder='Your email' value={email} onChange={e => setEmail(e.target.value)} />
          <Input label='Password' type='password' required placeholder='Choose a password' value={password} onChange={e => setPassword(e.target.value)} />
          <div className={styles.roleToggle}>
            <label><input type='radio' name='role' value='STUDENT' checked={role === 'STUDENT'} onChange={() => setRole('STUDENT')} /> Student</label>
            <label><input type='radio' name='role' value='TEACHER' checked={role === 'TEACHER'} onChange={() => setRole('TEACHER')} /> Teacher</label>
          </div>
          <Button variant='primary' type='submit' fullWidth isLoading={loading}>Register</Button>
          <p className={styles.loginLink}>Already have an account? <a href='/login'>Sign In</a></p>
        </form>
      </div>
      <div className={styles.visual}>
        <div className={styles.branding}>
          <h1>Join Learnova</h1>
          <p>Start your learning journey today.</p>
        </div>
      </div>
    </div>
  );
}
