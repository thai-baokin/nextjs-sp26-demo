import React from 'react';
import Link from 'next/link';
import styles from './profile.module.css';

export const metadata = {
  title: 'Profile - Thái Bảo',
  description: 'Trang profile của Thái Bảo',
};

export default function ProfilePage() {
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.avatar} aria-hidden>
          <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="60" fill="#60a5fa" />
            <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="36" fill="#fff" fontFamily="Arial, sans-serif">TB</text>
          </svg>
        </div>

        <h1 className={styles.name}>Thái Bảo</h1>
        <p className={styles.role}>Student</p>

        <div className={styles.info}>
          <h2>Sở thích</h2>
          <p>Ca Hát</p>
        </div>

        <Link href="/" className={styles.back}>← Quay về</Link>
      </div>
    </main>
  );
}
