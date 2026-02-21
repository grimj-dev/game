import Badge from './Badge';
import StarRating from './StarRating';
import './GameCard.css';

export default function GameCard({ game, onClick }) {
  return (
    <article className="game-card" onClick={() => onClick(game)}>
      <div className="game-card__thumbnail">
        <img
          className="game-card__img"
          src={game.thumbnail}
          alt={game.title}
          loading="lazy"
        />
        {game.cleared && <span className="game-card__cleared">CLEARED</span>}
      </div>
      <div className="game-card__body">
        <h3 className="game-card__title">{game.title}</h3>
        <div className="game-card__meta">
          <Badge label={game.genre} variant="genre" />
          <Badge label={game.platform} />
        </div>
        <div className="game-card__rating">
          <StarRating value={game.rating} />
          <span className="game-card__playtime">{game.playTime}h</span>
        </div>
      </div>
    </article>
  );
}
