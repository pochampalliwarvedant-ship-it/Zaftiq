import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

interface ForgotPasswordScreenProps {
    onNavigateToLogin: () => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onNavigateToLogin }) => {
    const { sendPasswordReset } = useContext(AppContext);
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);
        await sendPasswordReset(email);
        setMessage(`If an account with ${email} exists, a password reset link has been sent.`);
        setIsLoading(false);
    };

    return (
        <div className="h-screen w-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 font-sans max-w-md mx-auto p-8">
            <div className="w-full">
                <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-2">
                    Zaftiq<span className="text-brand-green">Trade</span>
                </h1>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Reset your password.</p>

                {message ? (
                    <div className="text-center p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-md">
                        <p>{message}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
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
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400"
                            >
                                {isLoading ? 'Sending...' : 'Send Reset Link'}
                            </button>
                        </div>
                    </form>
                )}
                 <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                    Remembered your password?{' '}
                    <button onClick={onNavigateToLogin} className="font-medium text-brand-green hover:text-green-500">
                        Back to Sign in
                    </button>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordScreen;
