'use client';

import useI18n from '@/lib/i18n/useI18n';
import styles from './TeamIndicators.module.css';

// One horizontal bar per participant, for competitive debriefs where a ranking says more than a radar.
// rows: [{ id, name, score }]; `max` defaults to the best score.
export default function ScoreBars({ rows, max = null, title = null, unit = 'pts' }) {
  const { t } = useI18n();
  const items = (Array.isArray(rows) ? rows : [])
    .map((row) => ({ ...row, score: Number(row.score) }))
    .filter((row) => Number.isFinite(row.score));
  if (items.length < 2) return null;
  const top = Number(max) > 0 ? Number(max) : Math.max(...items.map((row) => row.score), 1);
  const total = items.reduce((sum, row) => sum + row.score, 0);
  const mean = Math.round(total / items.length);
  return (
    <section className={styles.panel} data-team-indicators>
      <h3 className={styles.title}>{title || t('teamIndicators.scoreSpreadTitle')}</h3>
      <p className={styles.note}>{t('teamIndicators.scoreSpreadNote', { average: mean, unit })}</p>
      <ul className={styles.list}>
        {items.map((row) => (
          <li key={row.id ?? row.name} className={styles.item}>
            <div className={styles.itemHead}>
              <span className={styles.itemTitle}>{row.name}</span>
              <strong className={styles.itemScore}>{row.score} {unit}</strong>
            </div>
            <span className={styles.bar} aria-hidden="true">
              <span style={{ width: `${Math.max(0, Math.min(100, (row.score / top) * 100))}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
