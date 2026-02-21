import { useState, useEffect} from "react";
import ExerciseSearch from "./components/ExerciseSearch";
import WorkoutLog from "./components/WorkoutLog";
import ProgressChart from "./components/ProgressChart";
import WorkoutHistory from "./components/WorkoutHistory";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import './App.css'

function App() {
    const [workouts, setWorkouts] = useState([]);
    const [ exercise, setExercise] = useState([]);
    const[error, setError]= useState("");

    useEffect(() => {
        const getExercises = async () => {
            try {
                const response = await fetch("https://wger.de/api/v2/exercise/?language=2&limit=20");
                if (!response.ok) {
                    throw new Error('Failed to fetch exercises');
                }
                const data = await response.json();
                setExercise(data);
            } catch (err) {
                setError(err.message);
            }
        };
        getExercises();
    }, []);
    return (
        <div className= "min-h-screen bg-green-500 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">Fitness Tracker</h1>
            {error && (
                <p className="text-red-600 text-center mb-4">
                    {error}
                    </p>

                )}

            <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 bg-white space-y-6">
                <WorkoutLog workouts={workouts} setWorkouts={setWorkouts} exercises={exercise} />
                <ExerciseSearch exercises={exercise} />
                </div>
                <div className="md:w-2/3 bg-white space-y-6">
                    <ProgressChart workouts={workouts} />
                    <WorkoutHistory workouts={workouts} />
                    </div>

            </div>
        </div>
    )
};
export default App;
