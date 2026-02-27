import {useState} from 'react';

const ExerciseSearch = ({ exercises = []}) => {
    const [searchTerm, setSearchTerm] = useState("");

    const safeExercises = Array.isArray(exercises)? exercises : [];
    const filteredExercises = safeExercises.filter((exercise) => 
     exercise.name?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return(
        <div className="bg-white p-4 rounded shadow-md w-full max-w-md mx-auto"
        style={{
    backgroundImage: `
      linear-gradient(135deg, rgba(59,130,246,0.9), rgba(168,85,247,0.9)),
      linear-gradient(to bottom, #1e293b, #0f172a)
    `
  }}
>
            <h2 className="text-xl font-bold mb-4">Search Exercises</h2>
            <input
                type="text"
                placeholder="Search exercises..."
                className="w-full p-2 border border-gray-300 rounded mb-4"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <ul className="space-y-2">
                {filteredExercises.map((exercise) => (
                    <li key={exercise.id} className="p-2 border-b border-gray-200">
                        {exercise.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default ExerciseSearch;