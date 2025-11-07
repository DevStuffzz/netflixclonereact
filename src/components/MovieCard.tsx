import { useState } from 'react';
import type { Movie } from '../types/Movie';

interface MovieCardProps {
  movie: Movie;
  onClick?: (movie: Movie) => void;
  onPlayClick?: (movie: Movie) => void;
  onAddToList?: (movie: Movie) => void;
}

const MovieCard = ({ movie, onClick, onPlayClick, onAddToList }: MovieCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleCardClick = () => {
    onClick?.(movie);
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlayClick?.(movie);
  };

  const handleAddToListClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToList?.(movie);
  };

  return (
    <div 
      className="movie-card group min-w-[200px] md:min-w-[250px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Movie Poster */}
      <div className="relative overflow-hidden rounded-md">
        {!imageLoaded && (
          <div className="aspect-[2/3] bg-gray-800 animate-pulse rounded-md flex items-center justify-center">
            <div className="text-gray-400 text-sm">Loading...</div>
          </div>
        )}
        
        <img 
          src={movie.posterPath}
          alt={movie.title}
          className={`w-full aspect-[2/3] object-cover rounded-md transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={handleImageLoad}
        />
        
        {/* Hover Overlay */}
        {isHovered && imageLoaded && (
          <div className="absolute inset-0 bg-black bg-opacity-60 rounded-md transition-opacity duration-300">
            <div className="absolute inset-0 flex flex-col justify-between p-4">
              {/* Top Actions */}
              <div className="flex justify-end space-x-2">
                <button
                  onClick={handleAddToListClick}
                  className="w-8 h-8 bg-black bg-opacity-60 rounded-full flex items-center justify-center hover:bg-opacity-80 transition-all"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>
              </div>
              
              {/* Bottom Info */}
              <div className="text-white">
                <h3 className="font-semibold text-sm mb-1 line-clamp-2">{movie.title}</h3>
                <div className="flex items-center space-x-2 text-xs">
                  <div className="flex items-center space-x-1">
                    <svg className="w-3 h-3 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>{movie.voteAverage}</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span>{new Date(movie.releaseDate).getFullYear()}</span>
                </div>
                
                {/* Play Button */}
                <button
                  onClick={handlePlayClick}
                  className="w-8 h-8 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all mt-2"
                >
                  <svg className="w-4 h-4 text-black ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;