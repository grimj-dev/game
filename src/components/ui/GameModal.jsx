import { useEffect } from 'react';
import Badge from './Badge';
import StarRating from './StarRating';
import './GameModal.css';

export default function GameModal({ game, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!game) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>✕</button>

        <div className="modal__hero">
          <img
            className="modal__hero-img"
            src={game.heroImage}
            alt={game.title}
          />
          <div className="modal__hero-overlay">
            <h2 className="modal__title">{game.title}</h2>
          </div>
        </div>

        <div className="modal__content">
          <div className="modal__badges">
            <Badge label={game.genre} variant="genre" />
            <Badge label={game.platform} />
            {game.cleared && <span className="modal__cleared-badge">CLEARED</span>}
          </div>

          <div className="modal__info-grid">
            <div className="modal__info-item">
              <span className="modal__info-label">개발사</span>
              <span className="modal__info-value">{game.developer}</span>
            </div>
            <div className="modal__info-item">
              <span className="modal__info-label">퍼블리셔</span>
              <span className="modal__info-value">{game.publisher}</span>
            </div>
            <div className="modal__info-item">
              <span className="modal__info-label">출시일</span>
              <span className="modal__info-value">{game.releaseDate}</span>
            </div>
            <div className="modal__info-item">
              <span className="modal__info-label">플레이 시간</span>
              <span className="modal__info-value">{game.playTime}시간</span>
            </div>
          </div>

          <div className="modal__ratings">
            <div className="modal__rating-item">
              <span className="modal__rating-label">평점</span>
              <StarRating value={game.rating} />
            </div>
            <div className="modal__rating-item">
              <span className="modal__rating-label">난이도</span>
              <StarRating value={game.difficulty} />
            </div>
          </div>

          <div className="modal__section">
            <h3 className="modal__section-title">게임 소개</h3>
            <p className="modal__text">{game.description}</p>
          </div>

          <div className="modal__section">
            <h3 className="modal__section-title">리뷰</h3>
            <p className="modal__text modal__review">{game.review}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
