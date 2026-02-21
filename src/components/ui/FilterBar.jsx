import { FILTERS } from '../../constants/content';
import './FilterBar.css';

export default function FilterBar({ activeGenre, activePlatform, searchQuery, onGenreChange, onPlatformChange, onSearchChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <span className="filter-bar__search-icon">🔍</span>
        <input
          type="text"
          className="filter-bar__input"
          placeholder="게임 검색..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-bar__group">
        <span className="filter-bar__label">장르</span>
        <div className="filter-bar__tabs">
          {FILTERS.genres.map((genre) => (
            <button
              key={genre}
              className={`filter-bar__tab ${activeGenre === genre ? 'filter-bar__tab--active' : ''}`}
              onClick={() => onGenreChange(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-bar__group">
        <span className="filter-bar__label">플랫폼</span>
        <div className="filter-bar__tabs">
          {FILTERS.platforms.map((platform) => (
            <button
              key={platform}
              className={`filter-bar__tab ${activePlatform === platform ? 'filter-bar__tab--active' : ''}`}
              onClick={() => onPlatformChange(platform)}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
