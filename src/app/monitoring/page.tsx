'use client';

import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { SpiritList } from '@/widgets/spirit-list';
import styles from './monitoring-page.module.scss';

export default function MonitoringPage() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const eventSource = new EventSource('/api/spirits/events');

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'threat-update') {
        queryClient.setQueryData(['spirits'], (old: any) => {
          if (!old) return old;
          return old.map((spirit: any) =>
            spirit.id === data.spiritId
              ? { ...spirit, threatLevel: data.newThreatLevel }
              : spirit
          );
        });
      }
    };

    eventSource.onerror = () => {
      console.error('SSE connection error');
    };

    return () => {
      eventSource.close();
    };
  }, [queryClient]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Spirit Nexus Monitor</h1>
        <p className={styles.subtitle}>Real-time anomaly monitoring</p>
      </header>
      <main className={styles.main}>
        <SpiritList />
      </main>
    </div>
  );
}
