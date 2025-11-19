import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ title, posterURL, rating }) => {
  return (
    <Link to={`/movie/${encodeURIComponent(title)}`}>
      <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition">
        <img src={posterURL} alt={title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-yellow-500 font-semibold"> {rating}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
