import { useState, useEffect} from "react";
import { fetchExercises} from "./services/api"
import ExerciseSearch from "./components/ExerciseSearch";
import WorkoutLog from "./components/WorkoutLog";
import ProgressChart from "./components/ProgressChart";
import WorkoutHistory from "./components/WorkoutHistory";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Home from "./Home";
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
    const clearWorkouts = () => {
  localStorage.removeItem("workouts");
  setWorkouts([]);
};

    //fetch exercises on component mount and save workouts to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("workouts", JSON.stringify(workouts));
    }, [workouts]);

        useEffect(() => {
    const getExercises = async () => {
    try {
      const data = await fetchExercises();
      setExercise(data);
      console.log("Exercises loaded:", data);
    } catch (err) {
      setError("Failed to fetch exercises");
      console.error(err);
    }
  };

    getExercises();
}, []);
    return (
  <div className="min-h-screen">
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Everything below should have Navbar */}
      <Route
        path="/*"
        element={
          <>
            <Navbar />
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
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
                element={<WorkoutHistory workouts={workouts} clearWorkouts={clearWorkouts}/>}
              />
              <Route
                path="/exercise-search"
                element={<ExerciseSearch exercises={exercise} />}
              />
            </Routes>
          </>
        }
      />
    </Routes>
  </div>
);
};
export default App;