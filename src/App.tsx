import { useState, useEffect } from 'react';
import type { Movie, MovieCategory } from './types/Movie';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';
import { getFeaturedMovie, getAllCategories } from './api/mockApi';

function App() {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [categories, setCategories] = useState<MovieCategory[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [featured, movieCategories] = await Promise.all([
          getFeaturedMovie(),
          getAllCategories()
        ]);
        
        setFeaturedMovie(featured);
        setCategories(movieCategories);
      } catch (error) {
        console.error('Error loading movie data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handlePlayClick = (movie: Movie) => {
    console.log('Playing movie:', movie.title);
    // In a real app, this would start video playback
    alert(`Playing: ${movie.title}`);
  };

  const handleAddToList = (movie: Movie) => {
    console.log('Adding to list:', movie.title);
    // In a real app, this would add to user's list
    alert(`Added to list: ${movie.title}`);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading Netflix...</div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Header />
      
      {featuredMovie && (
        <HeroBanner 
          movie={featuredMovie}
          onPlayClick={handlePlayClick}
          onInfoClick={handleMovieClick}
        />
      )}
      
      <div className="relative z-20 -mt-32 space-y-8 pb-20">
        {categories.map((category) => (
          <MovieRow
            key={category.title}
            title={category.title}
            movies={category.movies}
            onMovieClick={handleMovieClick}
            onPlayClick={handlePlayClick}
            onAddToList={handleAddToList}
          />
        ))}
      </div>

      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={closeModal}
        onPlayClick={handlePlayClick}
        onAddToList={handleAddToList}
      />
    </div>
  );
}

export default App;
