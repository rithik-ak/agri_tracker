import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="bg-green-600 text-white p-4 flex justify-between items-center">
            <div className="text-xl font-bold">
                <Link to="/">AgriTracker</Link>
            </div>
            <nav>
                <ul className="flex space-x-4">
                    {user ? (
                        <>
                            <li>
                                <Link to="/" className="hover:underline">Dashboard</Link>
                            </li>
                            <li>
                                <Link to="/expenses" className="hover:underline">Expenses</Link>
                            </li>
                            <li>
                                <Link to="/incomes" className="hover:underline">Income</Link>
                            </li>
                            <li>
                                <Link to="/settings" className="hover:underline">Settings</Link>
                            </li>
                            <li>
                                <button onClick={onLogout} className="bg-red-500 hover:bg-red-700 px-3 py-1 rounded">
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to="/login" className="hover:underline">Login</Link>
                            </li>
                            <li>
                                <Link to="/register" className="hover:underline">Register</Link>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
