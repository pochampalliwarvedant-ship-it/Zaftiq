import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AccountType } from '../types';

const AccountSwitcher: React.FC = () => {
    const { accountType, switchAccountType } = useContext(AppContext);

    return (
        <div className="flex bg-gray-200 dark:bg-gray-700 rounded-lg p-1 text-sm">
            <button
                onClick={() => switchAccountType('demo')}
                className={`flex-1 py-1 px-3 font-semibold rounded-md transition-colors text-xs ${
                    accountType === 'demo' ? 'bg-white dark:bg-gray-800 shadow text-brand-green' : 'text-gray-600 dark:text-gray-400'
                }`}
            >
                Demo
            </button>
            <button
                onClick={() => switchAccountType('real')}
                className={`flex-1 py-1 px-3 font-semibold rounded-md transition-colors text-xs ${
                    accountType === 'real' ? 'bg-white dark:bg-gray-800 shadow text-brand-green' : 'text-gray-600 dark:text-gray-400'
                }`}
            >
                Real
            </button>
        </div>
    );
};

export default AccountSwitcher;