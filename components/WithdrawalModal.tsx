import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

interface WithdrawalModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const WithdrawalModal: React.FC<WithdrawalModalProps> = ({ isOpen, onClose }) => {
    const { wallet, requestWithdrawal } = useContext(AppContext);
    const [amount, setAmount] = useState('');
    const [upiId, setUpiId] = useState('');
    const [error, setError] = useState('');

    const handleWithdraw = () => {
        setError('');
        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            setError('Please enter a valid amount.');
            return;
        }
        if (numAmount > wallet.withdrawable) {
            setError('Withdrawal amount exceeds available funds.');
            return;
        }
        if (!upiId || !/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/.test(upiId)) {
            setError('Please enter a valid UPI ID (e.g., yourname@bank).');
            return;
        }
        requestWithdrawal(numAmount, upiId);
        onClose();
    };
    
    // Reset state when modal opens
    React.useEffect(() => {
        if(isOpen) {
            setAmount('');
            setUpiId('');
            setError('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-end z-50">
            <div className="bg-white dark:bg-gray-800 rounded-t-2xl p-4 w-full max-w-md animate-slide-up">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">Withdraw Funds</h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 text-2xl">&times;</button>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    Withdrawable Balance: <span className="font-semibold text-gray-800 dark:text-white">₹{wallet.withdrawable.toLocaleString('en-IN')}</span>
                </p>

                <div className="mb-4">
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="upiId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">UPI ID</label>
                    <input
                        type="text"
                        id="upiId"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@bank"
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                </div>
                
                {error && <p className="text-sm text-brand-red mb-4">{error}</p>}

                <button
                    onClick={handleWithdraw}
                    className="w-full py-3 rounded-md text-white font-bold bg-brand-green hover:bg-green-600"
                >
                    Confirm Withdrawal
                </button>
            </div>
        </div>
    );
};

export default WithdrawalModal;