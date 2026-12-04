'use client';

import { useId } from 'react';
import useI18n from '@/lib/i18n/useI18n';
import { TEAM_INDICATOR_KEYS } from '@/lib/challenges/teamIndicators';
import styles from './TeamIndicators.module.css';

const SIZE = 220;
const CENTER = SIZE / 2;
const RADIUS = 78;
const RINGS = [25, 50, 75, 100];

function point(index, count, percent) {
  const angle = (-Math.PI / 2) + (index * 2 * Math.PI) / count;
  const distance = (RADIUS * percent) / 100;
  return [CENTER + Math.cos(angle) * distance, CENTER + Math.sin(angle) * distance];
}

function toPath(points) {
  return `${points.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')}Z`;
}

function Radar({ rows, label }) {
  const count = rows.length;
  const filled = rows.map((row, index) => point(index, count, Number.isFinite(row.score) ? row.score : 0));
  return (
    <svg className={styles.radar} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label} data-board-direction="ltr">
      {RINGS.map((ring) => (
        <path key={ring} className={styles.ring} d={toPath(rows.map((_, index) => point(index, count, ring)))} />
      ))}
      {rows.map((row, index) => {
        const [x, y] = point(index, count, 100);
        return <line key={row.key} className={styles.spoke} x1={CENTER} y1={CENTER} x2={x} y2={y} />;
      })}
      <path className={styles.area} d={toPath(filled)} />
      {rows.map((row, index) => {
        if (!Number.isFinite(row.score)) return null;
        const [x, y] = filled[index];
        return <circle key={row.key} className={styles.dot} cx={x} cy={y} r="3.5" />;
      })}
      {rows.map((row, index) => {
        const [x, y] = point(index, count, 100 + 24);
        const anchor = Math.abs(x - CENTER) < 6 ? 'middle' : x > CENTER ? 'start' : 'end';
        return (
          <text key={row.key} className={`${styles.axisLabel}${Number.isFinite(row.score) ? '' : ` ${styles.axisLabelMuted}`}`} x={x} y={y} textAnchor={anchor} dominantBaseline="middle">
            {row.label}
          </text>
        );
      })}
    </svg>
  );
}

// Radar (3+ measured axes) and one bar per indicator. `indicators` is { key: { score: 0-100 | null } }.
export default function TeamIndicators({ indicators, title = null, note = null, keys = TEAM_INDICATOR_KEYS }) {
  const { t } = useI18n();
  const headingId = useId();
  const rows = keys.map((key) => ({
    key,
    label: t(`teamIndicators.${key}.title`),
    what: t(`teamIndicators.${key}.what`),
    score: Number.isFinite(indicators?.[key]?.score) ? indicators[key].score : null,
  }));
  const measured = rows.filter((row) => row.score !== null);
  if (!measured.length) return null;

  return (
    <section className={styles.panel} aria-labelledby={headingId} data-team-indicators>
      <h3 id={headingId} className={styles.title}>{title || t('teamIndicators.title')}</h3>
      <p className={styles.note}>{note || t('teamIndicators.note')}</p>
      <div className={styles.layout}>
        {measured.length >= 3 ? (
          <Radar rows={rows} label={rows.map((row) => `${row.label} ${row.score === null ? t('teamIndicators.notMeasured') : `${row.score}/100`}`).join(', ')} />
        ) : null}
        <ul className={styles.list}>
          {rows.map((row) => (
            <li key={row.key} className={styles.item}>
              <div className={styles.itemHead}>
                <span className={styles.itemTitle}>{row.label}</span>
                <strong className={styles.itemScore}>
                  {row.score === null ? t('teamIndicators.notMeasured') : t('teamIndicators.scoreOutOf', { score: row.score })}
                </strong>
              </div>
              <span className={styles.bar} aria-hidden="true">
                <span style={{ width: `${row.score ?? 0}%` }} />
              </span>
              <span className={styles.what}>{row.what}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
