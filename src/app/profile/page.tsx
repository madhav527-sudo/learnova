'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { getInitials } from '@/lib/utils';
import styles from './page.module.css';

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [year, setYear] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetch('/api/users/me')
      .then(r => r.json())
      .then(d => {
        if (d.success && d.data) {
          setName(d.data.name || '');
          setEmail(d.data.email || '');
          setCollege(d.data.studentProfile?.college?.name || 'Not assigned');
          setYear(d.data.studentProfile?.year ? `Year ${d.data.studentProfile.year}` : '—');
        }
      })
      .catch(console.error);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      const res = await fetch('/api/users/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      const json = await res.json();
      setStatus(json.success ? 'Profile updated!' : json.error || 'Update failed');
    } catch {
      setStatus('Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout pageTitle='Profile' userName={name || 'User'}>
      <div className={styles.container}>
        <h1>My Profile</h1>
        <div className={styles.content}>
          <Card className={styles.profileCard}>
            <div className={styles.avatarSection}>
              <div className={styles.avatar}>{getInitials(name || 'User')}</div>
            </div>
            <form className={styles.form} onSubmit={handleSave}>
              <Input label='Full Name' value={name} onChange={e => setName(e.target.value)} required />
              <Input label='Email' type='email' value={email} disabled />
              <Input label='College/University' value={college} disabled />
              <Input label='Current Year' value={year} disabled />
              {status && <p>{status}</p>}
              <Button variant='primary' type='submit' isLoading={loading}>Save Changes</Button>
            </form>
          </Card>

          <div className={styles.sidebar}>
            <Card className={styles.settingsCard}>
              <h2>Account Info</h2>
              <div className={styles.settingsList}>
                <p>Your profile changes persist directly to the Learnova database.</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
