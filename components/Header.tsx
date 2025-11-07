import React from 'react';
import AccountSwitcher from './AccountSwitcher';

interface HeaderProps {
    title: string;
    showAccountSwitcher?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, showAccountSwitcher }) => {
    return (
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-black z-10 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>
            {showAccountSwitcher && <AccountSwitcher />}
        </div>
    );
};

export default Header;