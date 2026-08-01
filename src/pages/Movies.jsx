import React, { useEffect, useState } from 'react';
import API from '../api';
import { CheckSquare, Star, ListTodo } from 'lucide-react';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const res = await API.get('/movies');
        setMovies(res.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading movies: {error.message}</div>;

  return (
    <div className="animate-fade-in-up">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Movies</h1>
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {movies.map(movie => (
          <div key={movie.id} className="bg-white/80 dark:bg-slate-800/70 backdrop-blur-xl rounded-xl p-5 border border-slate-100 dark:border-slate-700/60 ring-1 ring-black/5 dark:ring-white/5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{movie.title}</p>
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/40 dark:to-indigo-900/20 p-2 rounded-lg">
                <Star size={18} className="text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Genre: {movie.genre}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Watch Status: {movie.watch_status}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Rating: {movie.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;