import {Link} from 'react-router-dom';

const Navbar = () => {
    return(
        <nav className="w-full bg-amber-300 px-6 py-4  text-white bg-no-repeat bg-cover"
       
        >
            <h1 className="text-3xl text-center font-italic font-bold">Fitness Tracker</h1>

            <div className="space-x-4 text-black ">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/workout-log">WorkoutLog</Link>
                <Link to="/progress">Progress</Link>
                <Link to="/history">History</Link>
            </div>
        </nav>
    );
};
export default Navbar;