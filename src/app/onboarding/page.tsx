'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import styles from './page.module.css';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [year, setYear] = useState(1);
  const [semester, setSemester] = useState(1);
  const [collegeId, setCollegeId] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [colleges, setColleges] = useState<{ id: string; name: string }[]>([]);
  const [subjects, setSubjects] = useState<{ id: string; name: string }[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('/api/colleges').then(r => r.json()).catch(() => ({ data: [] })),
      fetch('/api/subjects').then(r => r.json()).catch(() => ({ data: [] })),
    ]).then(([colRes, subRes]) => {
      if (Array.isArray(colRes.data)) setColleges(colRes.data);
      if (Array.isArray(subRes.data)) setSubjects(subRes.data);
    });
  }, []);

  const toggleSubject = (id: string) => {
    setSelectedSubjects(prev => (prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]));
  };

  const complete = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/students/onboarding', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year,
          semester,
          collegeId: collegeId || colleges[0]?.id,
          subjectIds: selectedSubjects,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error || 'Could not complete onboarding');
        setLoading(false);
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Welcome to Learnova</h1>
        <div className={styles.progressDots}>
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`${styles.dot} ${step >= s ? styles.active : ''}`} />
          ))}
        </div>
        {error && <p>{error}</p>}

        {step === 1 && (
          <div className={styles.step}>
            <h2>Select your Year</h2>
            <div className={styles.options}>
              {[1, 2, 3, 4].map(y => (
                <button
                  key={y}
                  className={styles.optionBtn}
                  onClick={() => {
                    setYear(y);
                    setStep(2);
                  }}
                >
                  Year {y}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 2 && (
          <div className={styles.step}>
            <h2>Select your Semester</h2>
            <div className={styles.options}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                <button
                  key={s}
                  className={styles.optionBtn}
                  onClick={() => {
                    setSemester(s);
                    setStep(3);
                  }}
                >
                  Semester {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {step === 3 && (
          <div className={styles.step}>
            <h2>Select your College</h2>
            <select
              className={styles.select}
              value={collegeId}
              onChange={e => {
                setCollegeId(e.target.value);
                if (e.target.value) setStep(4);
              }}
            >
              <option value=''>Choose college...</option>
              {colleges.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}
        {step === 4 && (
          <div className={styles.step}>
            <h2>Choose Subjects</h2>
            <div className={styles.grid}>
              {subjects.map(sub => (
                <label key={sub.id} className={styles.checkboxCard}>
                  <input
                    type='checkbox'
                    checked={selectedSubjects.includes(sub.id)}
                    onChange={() => toggleSubject(sub.id)}
                  />
                  <span>{sub.name}</span>
                </label>
              ))}
            </div>
            <Button variant='primary' className={styles.finishBtn} onClick={complete} isLoading={loading}>
              Complete Setup
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
