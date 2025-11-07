import React, { useContext } from 'react';
import Header from '../components/Header';
import { AppContext } from '../context/AppContext';

const ProfileScreen: React.FC = () => {
    const { user, theme, toggleTheme, logout } = useContext(AppContext);

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Header title="Profile" />
            <div className="p-4">
                <div className="flex items-center space-x-4 mb-6">
                    <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-full" />
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
                        <span className="text-gray-700 dark:text-gray-300">Dark Mode</span>
                        <button onClick={toggleTheme} className="relative inline-flex items-center h-6 rounded-full w-11 transition-colors bg-gray-200 dark:bg-gray-600">
                            <span className={`${
                                theme === 'dark' ? 'translate-x-6' : 'translate-x-1'
                            } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`} />
                        </button>
                    </div>
                    <button className="w-full text-left bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm text-gray-700 dark:text-gray-300">Brokerage Breakdown</button>
                    <button className="w-full text-left bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm text-gray-700 dark:text-gray-300">Support</button>
                    <button onClick={logout} className="w-full text-left bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm text-red-500 font-semibold">Logout</button>
                </div>
            </div>
        </div>
    );
};

export default ProfileScreen;