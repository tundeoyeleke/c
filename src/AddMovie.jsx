import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    trailer: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...form, rating: parseFloat(form.rating) });
    setForm({
      title: "",
      description: "",
      posterURL: "",
      rating: 0,
      trailer: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center gap-4 mb-10"
    >
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        className="input"
        placeholder="Title"
        required
      />
      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        className="input"
        placeholder="Description"
        required
      />
      <input
        name="posterURL"
        value={form.posterURL}
        onChange={handleChange}
        className="input"
        placeholder="Poster URL"
        required
      />
      <input
        name="trailer"
        value={form.trailer}
        onChange={handleChange}
        className="input"
        placeholder="YouTube Embed URL"
        required
      />
      <input
        type="number"
        name="rating"
        value={form.rating}
        onChange={handleChange}
        className="input"
        placeholder="Rating"
        min="0"
        max="10"
        required
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Movie
      </button>
    </form>
  );
};

export default AddMovie;
