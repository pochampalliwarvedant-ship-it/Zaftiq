import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

interface AddFundsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const UPI_ID = '7276077848@pthdfc';
const QR_CODE_URL = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=' + UPI_ID;

const AddFundsModal: React.FC<AddFundsModalProps> = ({ isOpen, onClose }) => {
    const { addFunds } = useContext(AppContext);
    const [amount, setAmount] = useState('');
    const [error, setError] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);

    const handleConfirmPayment = () => {
        setError('');
        const numAmount = parseFloat(amount);
        if (isNaN(numAmount) || numAmount <= 0) {
            setError('Please enter a valid amount you have paid.');
            return;
        }
        
        setIsVerifying(true);
        // Simulate payment verification
        setTimeout(() => {
            addFunds(numAmount);
            setIsVerifying(false);
            onClose();
        }, 2500);
    };
    
    React.useEffect(() => {
        if(isOpen) {
            setAmount('');
            setError('');
            setIsVerifying(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-end z-50">
            <div className="bg-white dark:bg-gray-800 rounded-t-2xl p-4 w-full max-w-md animate-slide-up">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-gray-800 dark:text-white">Add Funds to Real Account</h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 text-2xl">&times;</button>
                </div>
                
                <div className="text-center p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Scan the QR code or use the UPI ID</p>
                    <div className="flex justify-center mb-3">
                        <img src={QR_CODE_URL} alt="UPI QR Code" className="w-32 h-32 rounded-lg bg-white p-1" />
                    </div>
                    <p className="font-semibold text-gray-800 dark:text-white">{UPI_ID}</p>
                </div>

                <div className="my-4">
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount Deposited</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount you paid"
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                </div>
                
                {error && <p className="text-sm text-brand-red mb-4 text-center">{error}</p>}

                <button
                    onClick={handleConfirmPayment}
                    disabled={isVerifying}
                    className="w-full py-3 rounded-md text-white font-bold bg-brand-green hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-wait"
                >
                    {isVerifying ? 'Verifying Payment...' : 'I Have Paid'}
                </button>
                 <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                    Note: This is a simulation. Funds will be added after "verification".
                </p>
            </div>
        </div>
    );
};

export default AddFundsModal;