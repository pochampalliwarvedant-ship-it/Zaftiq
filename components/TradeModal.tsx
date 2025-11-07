import React, { useState, useContext, useMemo, useEffect } from 'react';
import { Option, OrderType, IndexName } from '../types';
import { AppContext } from '../context/AppContext';
import { BROKERAGE_FEE_PER_ORDER } from '../constants';

interface TradeModalProps {
    isOpen: boolean;
    onClose: () => void;
    option: Option;
    action: 'BUY' | 'SELL';
    indexName: IndexName;
    initialQuantity?: number;
}

const TradeModal: React.FC<TradeModalProps> = ({ isOpen, onClose, option, action, indexName, initialQuantity }) => {
    const { placeOrder, wallet, accountType, showNotification } = useContext(AppContext);

    const lotSize = useMemo(() => {
        switch(indexName) {
            case IndexName.NIFTY: return 50;
            case IndexName.BANKNIFTY: return 15;
            case IndexName.FINNIFTY: return 40;
            default: return 50;
        }
    }, [indexName]);

    const [quantity, setQuantity] = useState(initialQuantity || lotSize);
    const [orderType, setOrderType] = useState<OrderType>(OrderType.Market);
    const [limitPrice, setLimitPrice] = useState(option.ltp);

    useEffect(() => {
        if (isOpen) {
            setQuantity(initialQuantity || lotSize);
            setOrderType(OrderType.Market);
            setLimitPrice(option.ltp);
        }
    }, [isOpen, initialQuantity, lotSize, option.ltp]);

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val)) {
            setQuantity(val);
        } else {
            setQuantity(0);
        }
    };
    
    const incrementQuantity = () => setQuantity(q => q + lotSize);
    const decrementQuantity = () => setQuantity(q => Math.max(lotSize, q - lotSize));

    const effectivePrice = orderType === OrderType.Market ? option.ltp : limitPrice;
    const turnover = quantity * effectivePrice;
    const brokerage = BROKERAGE_FEE_PER_ORDER; // Fixed 50 Rs brokerage
    const totalCost = turnover + brokerage;

    const handleSubmit = () => {
        if (quantity <= 0) {
            showNotification("Quantity must be greater than zero.", 'error');
            return;
        }

        // Check for sufficient funds only for BUY orders in a REAL account
        if (accountType === 'real' && action === 'BUY') {
            if (wallet.balance === 0) {
                 showNotification("Please add money to your real account to start trading.", 'error');
                 return;
            }
            if (wallet.balance < totalCost) {
                showNotification("Insufficient funds to place this trade.", 'error');
                return;
            }
        }

        placeOrder({
            option,
            index: indexName,
            action,
            quantity,
            price: limitPrice,
            orderType,
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-end z-50">
            <div className="bg-white dark:bg-gray-800 rounded-t-2xl p-4 w-full max-w-md animate-slide-up">
                <div className="flex justify-between items-center mb-4">
                    <h2 className={`text-lg font-bold ${action === 'BUY' ? 'text-blue-500' : 'text-red-500'}`}>{action} {indexName} {option.strikePrice} {option.type}</h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-400 text-2xl">&times;</button>
                </div>
                
                <div className="flex justify-between text-sm mb-4">
                    <p className="text-gray-600 dark:text-gray-300">LTP: <span className="font-semibold text-gray-800 dark:text-white">{option.ltp.toFixed(2)}</span></p>
                    <p className="text-gray-600 dark:text-gray-300">Available Funds: <span className="font-semibold text-gray-800 dark:text-white">₹{wallet.balance.toLocaleString('en-IN')}</span></p>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity (Lots: {quantity/lotSize})</label>
                    <div className="flex items-center">
                        <button onClick={decrementQuantity} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-l-md">-</button>
                        <input type="number" value={quantity} onChange={handleQuantityChange} step={lotSize} className="w-full text-center p-2 border-y border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" />
                        <button onClick={incrementQuantity} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-r-md">+</button>
                    </div>
                </div>

                <div className="flex space-x-2 mb-4">
                    <button onClick={() => setOrderType(OrderType.Market)} className={`flex-1 py-2 rounded-md ${orderType === OrderType.Market ? 'bg-brand-green text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Market</button>
                    <button onClick={() => setOrderType(OrderType.Limit)} className={`flex-1 py-2 rounded-md ${orderType === OrderType.Limit ? 'bg-brand-green text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Limit</button>
                </div>

                {orderType === OrderType.Limit && (
                     <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Limit Price</label>
                        <input type="number" value={limitPrice} onChange={(e) => setLimitPrice(parseFloat(e.target.value))} className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800" />
                    </div>
                )}
                
                <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1 mb-4">
                    <div className="flex justify-between"><span>Margin Required:</span> <span>₹{turnover.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span></div>
                    <div className="flex justify-between"><span>Brokerage & Taxes:</span> <span>~₹{brokerage.toLocaleString('en-IN', {minimumFractionDigits: 2})}</span></div>
                    <div className="flex justify-between font-bold text-sm text-gray-800 dark:text-white"><span>Total {action === 'BUY' ? 'Cost' : 'Credit'}:</span> <span>₹{(action === 'BUY' ? totalCost : turnover - brokerage).toLocaleString('en-IN', {minimumFractionDigits: 2})}</span></div>
                </div>

                <button onClick={handleSubmit} className={`w-full py-3 rounded-md text-white font-bold ${action === 'BUY' ? 'bg-blue-500 hover:bg-blue-600' : 'bg-red-500 hover:bg-red-600'}`}>
                    {action}
                </button>
            </div>
        </div>
    );
};

export default TradeModal;