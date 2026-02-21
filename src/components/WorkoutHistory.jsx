const WorkoutHistory = ({ workouts}) => {
    if(!workouts.length) return <p className="text-center text-gray-500">No workouts logged yet.</p>;
    return(
        <div className="bg-white p-4 rounded shadow-md w-full max-w-lg mx-auto">
            <h2 className="text-xl font-bold mb-4">Workout History</h2>
            <ul>
                {workouts.map((w) => (
                    <li key={w.id} className="mb-2 border-b pb-2">
                        <p><strong>{w.exercise}</strong> - {w.sets} sets x {w.reps} reps @ {w.weight} lbs on {w.date}</p>
                        <p className="text-xl text-gray-500">{w.date}</p>              
                    </li>
                ))}
            </ul>
            </div>
    );
};
export default WorkoutHistory;