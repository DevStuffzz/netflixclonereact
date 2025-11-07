import { useRef, useState } from 'react';
import type { Movie } from '../types/Movie';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onMovieClick?: (movie: Movie) => void;
  onPlayClick?: (movie: Movie) => void;
  onAddToList?: (movie: Movie) => void;
}

const MovieRow = ({ title, movies, onMovieClick, onPlayClick, onAddToList }: MovieRowProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleClick = (direction: string) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      rowRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-white text-xl md:text-2xl font-bold px-4 md:px-12">{title}</h2>
      
      <div className="relative group">
        {/* Left Arrow */}
        <button
          className={`absolute left-2 top-0 bottom-0 z-40 w-12 flex items-center justify-center bg-black bg-opacity-50 text-white opacity-0 hover:opacity-100 transition-opacity duration-200 ${
            !isMoved && 'hidden'
          }`}
          onClick={() => handleClick('left')}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Movies Container */}
        <div
          ref={rowRef}
          className="movie-row pb-4"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={onMovieClick}
              onPlayClick={onPlayClick}
              onAddToList={onAddToList}
            />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          className="absolute right-2 top-0 bottom-0 z-40 w-12 flex items-center justify-center bg-black bg-opacity-50 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          onClick={() => handleClick('right')}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;