import { useState, useEffect } from 'react';
import type { Movie } from '../types/Movie';

interface HeroBannerProps {
  movie?: Movie;
  onPlayClick?: (movie: Movie) => void;
  onInfoClick?: (movie: Movie) => void;
}

const HeroBanner = ({ movie, onPlayClick, onInfoClick }: HeroBannerProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (movie?.backdropPath) {
      const img = new Image();
      img.onload = () => setImageLoaded(true);
      img.src = movie.backdropPath;
    }
  }, [movie?.backdropPath]);

  if (!movie) {
    return (
      <div className="relative h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const truncateString = (str: string, num: number) => {
    if (str.length <= num) {
      return str;
    }
    return str.slice(0, num) + '...';
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      {imageLoaded && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${movie.backdropPath})`,
          }}
        />
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-lg">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              {movie.title}
            </h1>
            
            <p className="text-lg md:text-xl text-white mb-6 leading-relaxed">
              {truncateString(movie.description, 150)}
            </p>
            
            <div className="flex items-center space-x-2 mb-8">
              <div className="flex items-center space-x-1">
                <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-white font-semibold">{movie.voteAverage}</span>
              </div>
              <span className="text-gray-300">•</span>
              <span className="text-white">{movie.releaseDate}</span>
              {movie.runtime && (
                <>
                  <span className="text-gray-300">•</span>
                  <span className="text-white">{movie.runtime}m</span>
                </>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <button 
                className="netflix-button flex items-center space-x-2"
                onClick={() => onPlayClick?.(movie)}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                <span>Play</span>
              </button>
              
              <button 
                className="netflix-button-secondary flex items-center space-x-2"
                onClick={() => onInfoClick?.(movie)}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
};

export default HeroBanner;