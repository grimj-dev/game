import { useState } from 'react';
import { SECTION_TITLES } from '../../constants/content';
import { games } from '../../data/games';
import { useInView } from '../hooks/useInView';
import Badge from '../ui/Badge';
import StarRating from '../ui/StarRating';
import GameModal from '../ui/GameModal';
import './Featured.css';

const featuredGames = games.filter((g) => g.featured);

export default function Featured() {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [selectedGame, setSelectedGame] = useState(null);

  return (
    <section className="featured" id="featured" ref={ref}>
      <div className="featured__inner">
        <div className={`section-header ${isInView ? 'visible' : ''}`}>
          <h2 className="section-title">{SECTION_TITLES.featured}</h2>
          <p className="section-desc">{SECTION_TITLES.featuredDesc}</p>
        </div>

        <div className="featured__scroll">
          {featuredGames.map((game, index) => (
              <div
                key={game.id}
                className={`featured-card-wrapper ${isInView ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <article
                  className="featured-card"
                  onClick={() => setSelectedGame(game)}
                >
                  <div className="featured-card__image">
                    <img
                      className="featured-card__img"
                      src={game.heroImage}
                      alt={game.title}
                      loading="lazy"
                    />
                    <div className="featured-card__image-overlay">
                      <span className="featured-card__number">#{index + 1}</span>
                      <h3 className="featured-card__title">{game.title}</h3>
                    </div>
                  </div>
                  <div className="featured-card__body">
                    <div className="featured-card__meta">
                      <Badge label={game.genre} variant="genre" />
                      <Badge label={game.platform} />
                    </div>
                    <p className="featured-card__review">{game.review}</p>
                    <StarRating value={game.rating} />
                  </div>
                </article>
              </div>
            ))}
        </div>
      </div>

      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </section>
  );
}
