
import React from 'react';
import { Screen } from '../types';
import HomeIcon from './icons/HomeIcon';
import MarketIcon from './icons/MarketIcon';
import OrdersIcon from './icons/OrdersIcon';
import WalletIcon from './icons/WalletIcon';
import ProfileIcon from './icons/ProfileIcon';

interface BottomNavProps {
    activeScreen: Screen;
    setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
    screen: Screen;
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ screen, label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
            isActive ? 'text-brand-green' : 'text-gray-500 dark:text-gray-400'
        }`}
    >
        {icon}
        <span className="text-xs mt-1">{label}</span>
    </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
    const navItems = [
        { screen: Screen.Home, label: 'Home', icon: <HomeIcon /> },
        { screen: Screen.Market, label: 'Market', icon: <MarketIcon /> },
        { screen: Screen.Orders, label: 'Orders', icon: <OrdersIcon /> },
        { screen: Screen.Wallet, label: 'Wallet', icon: <WalletIcon /> },
        { screen: Screen.Profile, label: 'Profile', icon: <ProfileIcon /> },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around max-w-md mx-auto">
            {navItems.map(item => (
                <NavItem
                    key={item.screen}
                    screen={item.screen}
                    label={item.label}
                    icon={item.icon}
                    isActive={activeScreen === item.screen}
                    onClick={() => setActiveScreen(item.screen)}
                />
            ))}
        </div>
    );
};

export default BottomNav;
