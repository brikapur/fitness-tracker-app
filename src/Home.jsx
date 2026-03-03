import {useNavigate} from "react-router-dom";
function Home() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex items-center justify-center bg-center bg-no-repeat bg-cover filter contrast-120 brightness-90"
        style={{
        backgroundImage: "url('/fita.jpg')",
        }}
        
    >
            <div className="bg-black bg-opacity-80 rounded-lg p-8">
            <h1 className="text-3xl font-bold text-white text-center mb-6">Welcome to the Fitness Tracker</h1>

            <p className="text-center font-semibold text-2xl mb-4">Track your workouts, monitor your progress, and achieve your fitness goals!</p>
            
                <button 
                onClick={() => navigate("/dashboard")}
                 className="px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-700 transition">Lets Get Started</button>
            </div>
        </div>
    );
}
export default Home;
