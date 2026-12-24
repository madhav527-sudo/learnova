'use client';
import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import styles from './page.module.css';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users').then(r => r.json()).then(d => { setUsers(Array.isArray(d.data) ? d.data : []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout role='admin' pageTitle='User Management'>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>User Management</h1>
          <div className={styles.actions}>
            <Input placeholder='Search users...' />
            <select className={styles.select}>
              <option value='all'>All Roles</option>
              <option value='student'>Students</option>
              <option value='teacher'>Teachers</option>
            </select>
          </div>
        </div>
        
        {loading ? <Skeleton height='400px' /> : (
          <Card className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u: any) => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={styles[`role${u.role}`]}>{u.role}</span></td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className={styles.rowActions}>
                        <Button variant='secondary' size='sm'>Edit</Button>
                        <Button variant='secondary' size='sm' className={styles.deleteBtn}>Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
