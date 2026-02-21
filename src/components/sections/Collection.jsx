import { useState, useMemo } from 'react';
import { SECTION_TITLES } from '../../constants/content';
import { games } from '../../data/games';
import { useInView } from '../hooks/useInView';
import FilterBar from '../ui/FilterBar';
import GameCard from '../ui/GameCard';
import GameModal from '../ui/GameModal';
import './Collection.css';

export default function Collection() {
  const [ref, isInView] = useInView({ threshold: 0.05 });
  const [genre, setGenre] = useState('전체');
  const [platform, setPlatform] = useState('전체');
  const [search, setSearch] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchGenre = genre === '전체' || game.genre === genre;
      const matchPlatform = platform === '전체' || game.platform === platform;
      const matchSearch = search === '' || game.title.toLowerCase().includes(search.toLowerCase());
      return matchGenre && matchPlatform && matchSearch;
    });
  }, [genre, platform, search]);

  return (
    <section className="collection" id="collection" ref={ref}>
      <div className="collection__inner">
        <div className={`section-header ${isInView ? 'visible' : ''}`}>
          <h2 className="section-title">{SECTION_TITLES.collection}</h2>
          <p className="section-desc">{SECTION_TITLES.collectionDesc}</p>
        </div>

        <FilterBar
          activeGenre={genre}
          activePlatform={platform}
          searchQuery={search}
          onGenreChange={setGenre}
          onPlatformChange={setPlatform}
          onSearchChange={setSearch}
        />

        {filteredGames.length > 0 ? (
          <div className="collection__grid">
            {filteredGames.map((game, index) => (
              <div
                key={game.id}
                className={`collection__item ${isInView ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <GameCard game={game} onClick={setSelectedGame} />
              </div>
            ))}
          </div>
        ) : (
          <div className="collection__empty">
            <p>검색 결과가 없습니다.</p>
          </div>
        )}
      </div>

      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </section>
  );
}
