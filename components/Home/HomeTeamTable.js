import { Maximize2 } from 'lucide-react';
import { formatNumber } from '@/lib/i18n/format';
import styles from './HomeLanding.module.css';

// Illustration de la page d'accueil : cinq coéquipiers autour d'un défi, avec le minuteur partagé.
// Initiales fictives. Les places sont réparties sur un cercle (la première en haut à droite, pour laisser le haut libre à la bulle).
const SEATS = [
  { initials: 'NB', place: 'tableHome', speaking: true },
  { initials: 'CL', place: 'tableSite' },
  { initials: 'TR', place: 'tableHome' },
  { initials: 'YM', place: 'tableOffice' },
  { initials: 'AM', place: 'tableOffice' },
];
const PROGRESS = 0.68;
const RING_RADIUS = 46;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

function seatPosition(index) {
  const angle = (-54 + index * (360 / SEATS.length)) * (Math.PI / 180);
  return {
    left: `${50 + 41 * Math.cos(angle)}%`,
    top: `${50 + 41 * Math.sin(angle)}%`,
  };
}

export default function HomeTeamTable({ t, locale, onOpenPreview }) {
  return (
    <div className={styles.tableStage}>
      <figure className={styles.table} role="img" aria-label={t('landing.tableAria')}>
        <div className={styles.tableTop} aria-hidden="true">
          <svg className={styles.tableRing} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r={RING_RADIUS} className={styles.tableRingTrack} />
            <circle
              cx="50"
              cy="50"
              r={RING_RADIUS}
              className={styles.tableRingValue}
              strokeDasharray={`${RING_LENGTH * PROGRESS} ${RING_LENGTH}`}
            />
          </svg>
          <div className={styles.tableCenter}>
            <span className={styles.tableLive}>
              <span className={styles.liveDot} />
              {t('landing.tableLive')}
            </span>
            <span className={styles.tableChallenge}>CoPuzzle</span>
            <span className={styles.tableTimer}>12:40</span>
            <span className={styles.tableTimerLabel}>{t('landing.tableTimeLeft')}</span>
          </div>
        </div>

        {SEATS.map((seat, index) => (
          <div
            key={seat.initials}
            className={styles.seat}
            data-seat={index + 1}
            style={seatPosition(index)}
            aria-hidden="true"
          >
            <span className={styles.seatAvatar}>{seat.initials}</span>
            <span className={styles.seatPlace}>{t(`landing.${seat.place}`)}</span>
            {seat.speaking ? <span className={styles.seatBubble}>{t('landing.tableBubble')}</span> : null}
          </div>
        ))}
      </figure>

      <div className={styles.tableFoot}>
        <div className={styles.tableProgress} aria-hidden="true">
          <span>{t('landing.tableProgress')}</span>
          <span className={styles.tableProgressBar}>
            <span style={{ inlineSize: `${PROGRESS * 100}%` }} />
          </span>
          <span className={styles.tableProgressValue}>
            {formatNumber(PROGRESS, locale, { style: 'percent' })}
          </span>
        </div>
        <button type="button" className={styles.previewButton} onClick={onOpenPreview}>
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
          <span>{t('landing.seeFacilitatorView')}</span>
        </button>
      </div>
    </div>
  );
}
