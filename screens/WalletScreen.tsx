import React, { useContext, useState } from 'react';
import Header from '../components/Header';
import { AppContext } from '../context/AppContext';
import { Transaction } from '../types';
import WithdrawalModal from '../components/WithdrawalModal';
import AddFundsModal from '../components/AddFundsModal';

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const isCredit = transaction.type === 'DEPOSIT';
    const amountColor = isCredit ? 'text-brand-green' : transaction.type === 'WITHDRAWAL' ? 'text-brand-red' : 'text-gray-500 dark:text-gray-400';
    const amountPrefix = isCredit ? '+' : transaction.type === 'WITHDRAWAL' ? '-' : '';

    return (
        <div className="flex justify-between items-center py-3 border-b border-gray-100 dark:border-gray-700">
            <div>
                <p className="font-semibold text-sm text-gray-800 dark:text-gray-200">{transaction.description}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(transaction.timestamp).toLocaleString()}</p>
            </div>
            <p className={`font-semibold text-sm ${amountColor}`}>
                {amountPrefix}₹{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </p>
        </div>
    );
};


const WalletScreen: React.FC = () => {
    const { wallet, addFunds, accountType } = useContext(AppContext);
    const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
    const [isAddFundsModalOpen, setIsAddFundsModalOpen] = useState(false);

    const handleDeposit = () => {
        if (accountType === 'real') {
            setIsAddFundsModalOpen(true);
        } else {
            // Mock deposit for demo account
            const amount = prompt("Enter amount to deposit to Demo Account:", "10000");
            if (amount) {
                const parsedAmount = parseFloat(amount);
                if (!isNaN(parsedAmount) && parsedAmount > 0) {
                    addFunds(parsedAmount);
                } else {
                    alert("Please enter a valid amount.");
                }
            }
        }
    };

    return (
        <div>
            <Header title="My Wallet" />
            <div className="p-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Available Balance</p>
                        <p className={`text-sm font-semibold px-2 py-1 rounded-full ${accountType === 'demo' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                            {accountType === 'demo' ? 'Demo' : 'Real'} Account
                        </p>
                    </div>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                        ₹{wallet.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Withdrawable: ₹{wallet.withdrawable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                    <div className="flex space-x-3 mt-4">
                        <button 
                            onClick={handleDeposit}
                            className="flex-1 py-2 px-4 bg-brand-green text-white font-semibold rounded-md hover:bg-green-600 transition-colors"
                        >
                            Add Funds
                        </button>
                         <button
                            onClick={() => setIsWithdrawModalOpen(true)}
                            disabled={wallet.withdrawable <= 0}
                            className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Withdraw
                        </button>
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">Recent Transactions</h3>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
                        {wallet.transactions.length > 0 ? (
                            wallet.transactions.slice(0, 20).map(tx => <TransactionRow key={tx.id} transaction={tx} />)
                        ) : (
                            <p className="text-center text-gray-500 dark:text-gray-400 py-5">No transactions yet.</p>
                        )}
                    </div>
                </div>
            </div>
            <WithdrawalModal 
                isOpen={isWithdrawModalOpen}
                onClose={() => setIsWithdrawModalOpen(false)}
            />
            {accountType === 'real' && (
                <AddFundsModal
                    isOpen={isAddFundsModalOpen}
                    onClose={() => setIsAddFundsModalOpen(false)}
                />
            )}
        </div>
    );
};

export default WalletScreen;
