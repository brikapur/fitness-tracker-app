import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const ProgressChart = ({ workouts }) => {
    if (!workouts || workouts.length === 0) return <p className="text-center text-6xl text-gray-700">No workout data to display.</p>;
    const dates = [...new Set(workouts.map(w => w.date))];
    const weightsByDate = dates.map((date) => 
      workouts.filter(w => w.date === date).reduce((sum, w) => sum + Number(w.weight),0)
); 
        const data = {
            labels: dates,
            datasets: [{
                label: "Total Weight Lifted (kg)",
                data: weightsByDate,
                borderColor: "rgba(34,197,94,1)",
                backgroundColor: "rgba(34,197,94,0.3)",
                tension:0.4,
            }],
        };
        return(
            <div className="min-h-screen w-full bg-white p-4 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Progress Chart</h2>
                <Line data={data} />
            </div>
        );
    };
    export default ProgressChart;