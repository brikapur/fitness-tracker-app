import { useState, useEffect} from "react";
import { fetchExercises} from "./services/api"
import ExerciseSearch from "./components/ExerciseSearch";
import WorkoutLog from "./components/WorkoutLog";
import ProgressChart from "./components/ProgressChart";
import WorkoutHistory from "./components/WorkoutHistory";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import "./index.css";
import './App.css'
import { Routes, Route } from "react-router-dom";

function App() {
    
    const [workouts, setWorkouts] = useState(() => {
        const savedWorkouts = localStorage.getItem("workouts");
        return savedWorkouts ? JSON.parse(savedWorkouts) : [];
    });
    //exercise state and error handling for API fetch
    const [ exercise, setExercise] = useState([]);
    const[error, setError]= useState("");
    //fetch exercises on component mount and save workouts to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("workouts", JSON.stringify(workouts));
    }, [workouts]);
        const getExercises = async () => {
            try {
                const response = await fetch("https://wger.de/api/v2/exercise/?language=2&limit=20");
                if (!response.ok) {
                    throw new Error('Failed to fetch exercises');
                }
                const data = await response.json();
                setExercise(data.results || []);
            } catch (err) {
                setError(err.message);
            }
        };
        useEffect(() => {
    const getExercises = async () => {
        try {
            const response = await fetch("https://wger.de/api/v2/exercise/?language=2&limit=20");
            if (!response.ok) {
                throw new Error("Failed to fetch exercises");
            }
            const data = await response.json();
            setExercise(data.results || []);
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
                <Navbar />
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route
                    path="/workout-log"
                    element={<WorkoutLog workouts={workouts} setWorkouts={setWorkouts} exercises={exercise} />}
                />
            
                <Route
                    path="/progress"
                    element={<ProgressChart workouts={workouts} />}
                />
                <Route
                    path="/history"
                    element={<WorkoutHistory workouts={workouts} />}
                />
                <Route
                path="/exercise-search"
                element={<ExerciseSearch exercises={exercise} />}
                 />
            </Routes>
                

            </div>
        
    )
};
export default App;
