import { SECTION_TITLES, ABOUT } from '../../constants/content';
import { useInView } from '../hooks/useInView';
import './About.css';

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about__inner">
        <div className={`section-header ${isInView ? 'visible' : ''}`}>
          <h2 className="section-title">{SECTION_TITLES.about}</h2>
          <p className="section-desc">{SECTION_TITLES.aboutDesc}</p>
        </div>

        <div className={`about__card ${isInView ? 'visible' : ''}`}>
          <div className="about__avatar">
            <div className="about__avatar-placeholder">🎮</div>
          </div>

          <div className="about__content">
            <p className="about__bio">{ABOUT.bio}</p>

            <div className="about__genres">
              <span className="about__genres-label">좋아하는 장르</span>
              <div className="about__genre-tags">
                {ABOUT.favoriteGenres.map((genre) => (
                  <span key={genre} className="about__genre-tag">{genre}</span>
                ))}
              </div>
            </div>

            <blockquote className="about__quote">
              "{ABOUT.favoriteQuote}"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
