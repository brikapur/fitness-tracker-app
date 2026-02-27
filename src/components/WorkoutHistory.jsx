const WorkoutHistory = ({ workouts}) => {
    if(!workouts.length) return <p className="text-center text-5xl text-gray-700">No workouts logged yet.</p>;
    return(
        <div className="min-h-screen w-full"
        style={{
            backgroundImage: 'url("/bg-history.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}
        >
            <h2 className="text-xl font-bold mb-4">Workout History</h2>
            <ul>
                {workouts.map((w) => (
                    <li key={w.id} className="mb-2 border-b pb-2">
                        <p><strong>{w.exercise}</strong> - {w.sets} sets x {w.reps} reps @ {w.weight} lbs on {w.date}</p>
                        <p className="text-sm text-gray-500">{w.date}</p>              
                    </li>
                ))}
            </ul>
            </div>
    );
};
export default WorkoutHistory;