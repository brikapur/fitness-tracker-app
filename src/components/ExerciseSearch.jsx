import { useState, useEffect } from "react";

const ExerciseSearch = ({ exercises = [] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const safeExercises = Array.isArray(exercises) ? exercises : [];

  // Generate random suggestions when component loads or exercises update
 useEffect(() => {
  if (safeExercises.length > 0) {
    const shuffled = [...safeExercises]
      .filter(ex => ex.name)
      .sort(() => 0.5 - Math.random())
      .slice(0, 5);

    setSuggestions(shuffled);
  }
}, [safeExercises]);
  // Search filtering by name, case-insensitive
    const filteredExercises = safeExercises.filter(
  (exercise) =>
    exercise.name &&
    exercise.name.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div
      className="bg-white p-4 rounded shadow-md w-full max-w-md mx-auto"
      style={{
        backgroundImage: `
          linear-gradient(135deg, rgba(59,130,246,0.9), rgba(168,85,247,0.9)),
          linear-gradient(to bottom, #1e293b, #0f172a)
        `,
      }}
    >
      <h2 className="text-xl font-bold mb-4 text-black">
        Search Exercises
      </h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search exercises..."
        className="w-full p-2 border border-gray-300 rounded mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* ✨ Suggestions when search is empty */}
      {searchTerm.trim() === "" && suggestions.length > 0 && (
        <div className="mb-4">
          <h3 className="font-semibold text-gray-200 mb-2">
            ✨ Try these exercises
          </h3>

          <ul className="space-y-2">
            {suggestions.map((exercise) => (
              <li
                key={exercise.id}
                className="p-2 border-b border-gray-400 text-black"
              >
                {exercise.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Search Results */}
      <ul className="space-y-2">
        {filteredExercises.map((exercise) => (
          <li
            key={exercise.id}
            className="p-2 border-b border-gray-200 text-black"
          >
            {exercise.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExerciseSearch;