import { useNavigate} from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();

    const cards = [
        { title: "Workout Log", description: "Log your workouts and track your progress.", route: "/workout-log" },
        { title: "Exercise Search", description: "Find exercises and create your workout plan.", route: "/exercise-search" },
        { title: "Progress Chart", description: "Visualize your fitness progress over time.", route: "/progress-chart" },
        { title: "Workout History", description: "Review your past workouts and achievements.", route: "/workout-history" },
    ];

    return(
        <div className="min-h-screen bg-gray-100 px-6 py-16">
            <h1 className="text-3xl font-bold text-center mb-12">Welcome to your Fitness Dashboard</h1>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
                {cards.map((card, index) => (
                    <div key={index} onClick={() => navigate(card.route)} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                        <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
                        <p className="text-gray-600">{card.description}</p>
                       <div className="mt-4 bg-blue-500 text-white px-4 py-2 rounded text-center hover:bg-blue-600 transition-colors duration-300">
                           Go to {card.title}
                       </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Dashboard;