import React, { useState, useContext, useEffect } from 'react';
import { AppContextProvider, AppContext } from './context/AppContext';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import MarketScreen from './screens/MarketScreen';
import OrdersScreen from './screens/OrdersScreen';
import WalletScreen from './screens/WalletScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import { Screen } from './types';
import Notification from './components/Notification';

const AppContent: React.FC = () => {
    const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
    const { theme } = useContext(AppContext);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const renderScreen = () => {
        switch (activeScreen) {
            case Screen.Home:
                return <HomeScreen />;
            case Screen.Market:
                return <MarketScreen />;
            case Screen.Orders:
                return <OrdersScreen />;
            case Screen.Wallet:
                return <WalletScreen />;
            case Screen.Profile:
                return <ProfileScreen />;
            default:
                return <HomeScreen />;
        }
    };

    return (
        <div className="h-screen w-screen flex flex-col font-sans max-w-md mx-auto bg-white dark:bg-black shadow-2xl relative">
            <Notification />
            <main className="flex-1 overflow-y-auto pb-16">
                {renderScreen()}
            </main>
            <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
    );
};

const AuthGate: React.FC = () => {
    const { isAuthenticated, isLoading } = useContext(AppContext);
    const [authScreen, setAuthScreen] = useState<'login' | 'signup' | 'forgotPassword'>('login');

    if (isLoading) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <p className="text-gray-500 dark:text-gray-400">Loading Zaftiq Trade...</p>
            </div>
        );
    }

    if (isAuthenticated) {
        return <AppContent />;
    }

    if (authScreen === 'signup') {
        return <SignUpScreen onNavigateToLogin={() => setAuthScreen('login')} />;
    }
    
    if (authScreen === 'forgotPassword') {
        return <ForgotPasswordScreen onNavigateToLogin={() => setAuthScreen('login')} />;
    }

    return <LoginScreen 
                onNavigateToSignUp={() => setAuthScreen('signup')} 
                onNavigateToForgotPassword={() => setAuthScreen('forgotPassword')}
            />;
}

const App: React.FC = () => {
    return (
        <AppContextProvider>
            <AuthGate />
        </AppContextProvider>
    );
};

export default App;