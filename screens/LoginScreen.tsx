import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

interface LoginScreenProps {
    onNavigateToSignUp: () => void;
    onNavigateToForgotPassword: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigateToSignUp, onNavigateToForgotPassword }) => {
    const { login } = useContext(AppContext);
    const [email, setEmail] = useState('rakesh.s@example.com');
    const [password, setPassword] = useState('password123');
    const [error, setError] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoggingIn(true);
        const success = await login(email, password);
        if (!success) {
            setError('Invalid email or password. Please try again.');
        }
        setIsLoggingIn(false);
    };

    return (
        <div className="h-screen w-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 font-sans max-w-md mx-auto p-8">
            <div className="w-full">
                <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-2">
                    Zaftiq<span className="text-brand-green">Trade</span>
                </h1>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Welcome back to the market.</p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Email address
                        </label>
                        <div className="mt-1">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Password
                        </label>
                        <div className="mt-1">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green sm:text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                            />
                        </div>
                    </div>
                    
                    {error && <p className="text-sm text-brand-red">{error}</p>}

                    <div className="flex items-center justify-end">
                        <div className="text-sm">
                            <button type="button" onClick={onNavigateToForgotPassword} className="font-medium text-brand-green hover:text-green-500">
                                Forgot your password?
                            </button>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400"
                        >
                            {isLoggingIn ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>
                </form>
                 <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                    Not a member?{' '}
                    <button onClick={onNavigateToSignUp} className="font-medium text-brand-green hover:text-green-500">
                        Start trading now
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginScreen;