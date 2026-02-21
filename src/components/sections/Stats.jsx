import { SECTION_TITLES, STATS } from '../../constants/content';
import { useInView } from '../hooks/useInView';
import { useCountUp } from '../hooks/useCountUp';
import './Stats.css';

function StatItem({ stat, isActive, delay }) {
  const count = useCountUp(stat.value, isActive);
  const suffix = stat.value.replace(/[0-9,]/g, '');

  return (
    <div className={`stat-item ${isActive ? 'visible' : ''}`} style={{ animationDelay: delay }}>
      <span className="stat-item__icon">{stat.icon}</span>
      <span className="stat-item__value">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="stat-item__label">{stat.label}</span>
    </div>
  );
}

export default function Stats() {
  const [ref, isInView] = useInView({ threshold: 0.3 });

  return (
    <section className="stats" id="stats" ref={ref}>
      <div className="stats__inner">
        <div className={`section-header ${isInView ? 'visible' : ''}`}>
          <h2 className="section-title">{SECTION_TITLES.stats}</h2>
          <p className="section-desc">{SECTION_TITLES.statsDesc}</p>
        </div>

        <div className="stats__grid">
          {STATS.map((stat, index) => (
            <StatItem
              key={stat.label}
              stat={stat}
              isActive={isInView}
              delay={`${index * 0.15}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
