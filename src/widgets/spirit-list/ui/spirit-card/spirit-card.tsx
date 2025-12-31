'use client';

import { useCaptureSpirit } from '@/features/capture-spirit';
import type { Spirit } from '@/entities/spirit';
import styles from './spirit-card.module.scss';

interface SpiritCardProps {
  spirit: Spirit;
}

export function SpiritCard({ spirit }: SpiritCardProps) {
  const captureMutation = useCaptureSpirit();

  const handleCapture = () => {
    captureMutation.mutate(spirit.id, {
      onError: (error) => {
        alert(`Error: ${error.message}`);
      },
    });
  };

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'Low':
        return styles.threatLow;
      case 'Medium':
        return styles.threatMedium;
      case 'High':
        return styles.threatHigh;
      case 'Critical':
        return styles.threatCritical;
      default:
        return styles.threatLow;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{spirit.name}</h3>
        <span className={`${styles.threatLevel} ${getThreatColor(spirit.threatLevel)}`}>
          {spirit.threatLevel}
        </span>
      </div>
      <div className={styles.body}>
        <p className={styles.location}>
          <strong>Location:</strong> {spirit.location}
        </p>
        <p className={styles.status}>
          <strong>Status:</strong>{' '}
          <span className={spirit.status === 'Active' ? styles.active : styles.captured}>
            {spirit.status === 'Active' ? 'Active' : 'Captured'}
          </span>
        </p>
      </div>
      {spirit.status === 'Active' && (
        <button
          className={styles.captureButton}
          onClick={handleCapture}
          disabled={captureMutation.isPending}
        >
          {captureMutation.isPending ? 'Capturing...' : 'Capture'}
        </button>
      )}
    </div>
  );
}
