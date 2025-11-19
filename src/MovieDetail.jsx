import React from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetail = ({ movies }) => {
  const { title } = useParams();
  const movie = movies.find((m) => m.title === decodeURIComponent(title));

  if (!movie) return <div className="text-center p-10">Movie not found.</div>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded">
      <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>
      <p className="mb-4">{movie.description}</p>
      <div className="aspect-video mb-6">
        <iframe
          src={movie.trailer}
          title={movie.title}
          className="w-full h-full"
          allowFullScreen
        />
      </div>
      <Link to="/" className="text-blue-600 hover:underline">
         Back to Home
      </Link>
    </div>
  );
};

export default MovieDetail;
