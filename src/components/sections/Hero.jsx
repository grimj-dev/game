import { HERO } from '../../constants/content';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg" />
      <div className="hero__content">
        <h1 className="hero__title">{HERO.title}</h1>
        <p className="hero__subtitle">{HERO.subtitle}</p>
        <a href="#collection" className="hero__cta">
          {HERO.cta}
          <span className="hero__cta-arrow">→</span>
        </a>
      </div>
      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
