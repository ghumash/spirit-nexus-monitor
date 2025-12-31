'use client';

import { useQuery } from '@tanstack/react-query';
import { spiritApi } from '@/entities/spirit';
import { SpiritCard } from './spirit-card';
import styles from './spirit-list.module.scss';

export function SpiritList() {
  const { data: spirits, isLoading, error } = useQuery({
    queryKey: ['spirits'],
    queryFn: () => spiritApi.getAll(),
    refetchInterval: false,
  });

  if (isLoading) {
    return <div className={styles.loading}>Loading spirits...</div>;
  }

  if (error) {
    return (
      <div className={styles.error}>
        Loading error: {error instanceof Error ? error.message : 'Unknown error'}
      </div>
    );
  }

  if (!spirits || spirits.length === 0) {
    return <div className={styles.empty}>No active spirits</div>;
  }

  return (
    <div className={styles.list}>
      {spirits.map((spirit) => (
        <SpiritCard key={spirit.id} spirit={spirit} />
      ))}
    </div>
  );
}
