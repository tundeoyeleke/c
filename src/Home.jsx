import React, { useState } from "react";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieList from "./MovieList";

const Home = ({ movies, setMovies }) => {
  const [filter, setFilter] = useState({ title: "", rating: 0 });

  const filtered = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filter.title.toLowerCase()) &&
      m.rating >= filter.rating
  );

  const handleAdd = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center mb-6"> My Movie App</h1>
      <Filter setFilter={setFilter} />
      <AddMovie onAdd={handleAdd} />
      <MovieList movies={filtered} />
    </div>
  );
};

export default Home;
