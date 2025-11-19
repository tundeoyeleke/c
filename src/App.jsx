import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MovieDetail from "./MovieDetail";

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller by Christopher Nolan.",
      posterURL:
        "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/14552c93-d318-4563-a00b-343df7e35d0b/4beb5159-7570-4f7e-bd37-6f7ea0ccff52?host=wbd-images.prod-vod.h264.io&partner=beamcom",
      rating: 9,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
    },
    {
      title: "Interstellar",
      description: "An emotional sci-fi journey across space and time.",
      posterURL:
        "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      rating: 8.5,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
  ]);

  return (
    <Routes>
      <Route
        path="/"
        element={<Home movies={movies} setMovies={setMovies} />}
      />
      <Route path="/movie/:title" element={<MovieDetail movies={movies} />} />
    </Routes>
  );
};

export default App;
