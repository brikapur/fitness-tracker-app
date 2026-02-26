import {Link} from 'react-router-dom';

const Navbar = () => {
    return(
        <nav className="bg-blue-600 p-4 text-black flex justify-between items-center">
            <h1 className="text-3xl font-bold">Fitness Tracker</h1>

            <div className="space-x-4">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/workout-log">Workout Log</Link>
                <Link to="/progress">Progress</Link>
                <Link to="/history">History</Link>
            </div>
        </nav>
    );
};
export default Navbar;