import React from "react";

const Filter = ({ setFilter }) => {
  return (
    <div className="flex gap-4 mb-6 justify-center">
      <input
        className="px-4 py-2 border rounded w-64"
        placeholder="Search by title"
        onChange={(e) =>
          setFilter((prev) => ({ ...prev, title: e.target.value }))
        }
      />
      <input
        className="px-4 py-2 border rounded w-32"
        type="number"
        placeholder="Min rating"
        onChange={(e) =>
          setFilter((prev) => ({ ...prev, rating: Number(e.target.value) }))
        }
      />
    </div>
  );
};

export default Filter;
