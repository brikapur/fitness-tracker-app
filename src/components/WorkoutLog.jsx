import { useState } from 'react';

const WorkoutLog = ({ workouts, setWorkouts, exercises = [] }) => {
    const[exercise, setExercise] = useState("");
    const[sets, setSets] = useState("");
    const[reps, setReps] = useState("");
    const[weight, setWeight] = useState("");

    const addWorkout = () => {
        if(!exercise || !sets || !reps || !weight)
            return;
        const newWorkout = {
            id: Date.now(),
            exercise,
            sets,
            reps,
            weight,
            date: new Date().toLocaleDateString(),
        };
        setWorkouts([...workouts, newWorkout]);
        setExercise("");
        setSets("");
        setReps("");
        setWeight("");
    };
    return(
        <div className="min-h-screen w-full bg-cover bg-no-repeat bg-sky-300"
    
        >
            <h2 className="text-xl font-bold mb-4">Workout Log</h2>
            <select value={exercise} onChange={(e) => setExercise(e.target.value)} className="w-full p-2 border rounded mb-2">
                <option value="">Select Exercise</option>
                <option value="Bench Press">Bench Press</option>
                <option value="Squats">Squats</option>
                <option value="Deadlifts">Deadlifts</option>
            </select>
           
            <input type="number" placeholder="Sets" value={sets} onChange={(e) => setSets(e.target.value)} className="w-full p-2 border rounded mb-2"/>
            <input type="number" placeholder="Reps" value={reps} onChange={(e) => setReps(e.target.value)} className="w-full p-2 border rounded mb-2"/>
            <input type="number" placeholder="Weight (lbs)" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full p-2 border rounded mb-2"/>
            <button onClick={addWorkout} className="bg-blue-500 text-black text-3xl px-4 py-2 rounded hover:bg-blue-600 w-full">Add Workout</button>
            </div>
    );
};
export default WorkoutLog;