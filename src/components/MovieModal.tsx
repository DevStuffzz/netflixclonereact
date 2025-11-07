import { useEffect, useRef } from 'react';
import type { Movie } from '../types/Movie';

interface MovieModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onPlayClick?: (movie: Movie) => void;
  onAddToList?: (movie: Movie) => void;
}

const MovieModal = ({ movie, isOpen, onClose, onPlayClick, onAddToList }: MovieModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  const handlePlayClick = () => {
    onPlayClick?.(movie);
  };

  const handleAddToListClick = () => {
    onAddToList?.(movie);
  };

  const getGenreNames = (genreIds: number[]) => {
    const genreMap: { [key: number]: string } = {
      28: 'Action',
      12: 'Adventure',
      16: 'Animation',
      35: 'Comedy',
      80: 'Crime',
      99: 'Documentary',
      18: 'Drama',
      10751: 'Family',
      14: 'Fantasy',
      36: 'History',
      27: 'Horror',
      10402: 'Music',
      9648: 'Mystery',
      10749: 'Romance',
      878: 'Science Fiction',
      53: 'Thriller',
      10752: 'War',
      37: 'Western'
    };
    
    return genreIds.map(id => genreMap[id]).filter(Boolean).join(' • ');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
      <div 
        ref={modalRef}
        className="bg-black rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-800"
      >
        {/* Header with backdrop */}
        <div className="relative">
          <img 
            src={movie.backdropPath}
            alt={movie.title}
            className="w-full h-64 md:h-80 object-cover rounded-t-lg"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-t-lg" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-black bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Title and basic info */}
          <div className="absolute bottom-6 left-6 right-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{movie.title}</h2>
            
            {/* Action buttons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={handlePlayClick}
                className="netflix-button flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span>Play</span>
              </button>
              
              <button
                onClick={handleAddToListClick}
                className="w-10 h-10 bg-gray-600 bg-opacity-70 rounded-full flex items-center justify-center hover:bg-opacity-90 transition-all"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Movie details */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left column - Main details */}
            <div className="md:col-span-2 space-y-4">
              {/* Rating, year, runtime */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-white font-semibold">{movie.voteAverage}</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-white">{new Date(movie.releaseDate).getFullYear()}</span>
                {movie.runtime && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="text-white">{movie.runtime}m</span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-white text-lg leading-relaxed">
                {movie.description}
              </p>

              {/* Trailer */}
              {movie.trailer && (
                <div className="aspect-video">
                  <iframe
                    src={movie.trailer}
                    title={`${movie.title} Trailer`}
                    className="w-full h-full rounded-lg"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            {/* Right column - Additional info */}
            <div className="space-y-4">
              {/* Genres */}
              <div>
                <h4 className="text-gray-400 text-sm font-semibold mb-2">Genres:</h4>
                <p className="text-white text-sm">{getGenreNames(movie.genreIds)}</p>
              </div>

              {/* Vote count */}
              <div>
                <h4 className="text-gray-400 text-sm font-semibold mb-2">User Reviews:</h4>
                <p className="text-white text-sm">{movie.voteCount.toLocaleString()} votes</p>
              </div>

              {/* Original title */}
              {movie.originalTitle !== movie.title && (
                <div>
                  <h4 className="text-gray-400 text-sm font-semibold mb-2">Original Title:</h4>
                  <p className="text-white text-sm">{movie.originalTitle}</p>
                </div>
              )}

              {/* Language */}
              <div>
                <h4 className="text-gray-400 text-sm font-semibold mb-2">Language:</h4>
                <p className="text-white text-sm">{movie.originalLanguage.toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;