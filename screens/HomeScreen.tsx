import React, { useContext, useMemo, useState } from 'react';
import Header from '../components/Header';
import { AppContext } from '../context/AppContext';
import { Position } from '../types';
import PortfolioChart from '../components/PortfolioChart';
import ArrowUpIcon from '../components/icons/ArrowUpIcon';
import ArrowDownIcon from '../components/icons/ArrowDownIcon';
import TradeModal from '../components/TradeModal';

interface PositionCardProps {
    position: Position;
    isExpanded: boolean;
    onToggleExpand: () => void;
    onExit: () => void;
}

const PositionCard: React.FC<PositionCardProps> = ({ position, isExpanded, onToggleExpand, onExit }) => {
    const isProfit = position.pnl >= 0;
    const pnlColor = isProfit ? 'text-brand-green' : 'text-brand-red';

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-2 transition-shadow duration-200 hover:shadow-md">
            <div className="p-3 cursor-pointer" onClick={onToggleExpand}>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold text-sm text-gray-900 dark:text-white">{position.index} {position.option.strikePrice} {position.option.type}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Qty: {position.quantity} • Avg: {position.avgPrice.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                        <p className={`font-semibold text-sm ${pnlColor}`}>{isProfit ? '+' : ''}₹{position.pnl.toFixed(2)}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">LTP: {position.ltp.toFixed(2)}</p>
                    </div>
                </div>
            </div>
            {isExpanded && (
                <div className="bg-gray-50 dark:bg-gray-700/50 p-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-end space-x-2">
                         <button 
                            onClick={(e) => {
                                e.stopPropagation(); 
                                onExit();
                            }}
                            className="px-4 py-1 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-gray-800"
                        >
                            Exit Position
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const HomeScreen: React.FC = () => {
    const { positions, orders } = useContext(AppContext);
    const [expandedPositionId, setExpandedPositionId] = useState<string | null>(null);
    const [positionToTrade, setPositionToTrade] = useState<Position | null>(null);

    const handleToggleExpand = (positionId: string) => {
        setExpandedPositionId(prevId => (prevId === positionId ? null : positionId));
    };
    
    const handleExitPosition = (position: Position) => {
        setPositionToTrade(position);
    };

    const portfolioSummary = useMemo(() => {
        let totalInvestment = 0;
        let currentValue = 0;
        
        positions.forEach(pos => {
            totalInvestment += pos.avgPrice * pos.quantity;
            currentValue += pos.ltp * pos.quantity;
        });
        
        const totalPnl = currentValue - totalInvestment;
        const pnlPercent = totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;

        return { totalInvestment, currentValue, totalPnl, pnlPercent };
    }, [positions]);

    const { totalInvestment, currentValue, totalPnl, pnlPercent } = portfolioSummary;
    const isProfit = totalPnl >= 0;

    return (
        <div className="bg-gray-50 dark:bg-black min-h-full">
            <Header title="My Portfolio" showAccountSwitcher={true} />
            <div className="p-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">Investment</p>
                            <p className="font-semibold text-base text-gray-900 dark:text-white">₹{totalInvestment.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
                        </div>
                         <div>
                            <p className="text-gray-500 dark:text-gray-400">Current Value</p>
                            <p className="font-semibold text-base text-gray-900 dark:text-white">₹{currentValue.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 my-3"></div>
                    <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Overall P&L</p>
                        <div className={`flex items-center space-x-2 ${isProfit ? 'text-brand-green' : 'text-brand-red'}`}>
                            <h3 className="text-2xl font-bold">
                                ₹{totalPnl.toLocaleString('en-IN', {minimumFractionDigits: 2})}
                            </h3>
                            <div className="flex items-center text-sm">
                               {isProfit ? <ArrowUpIcon /> : <ArrowDownIcon />}
                               <span>{pnlPercent.toFixed(2)}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                 <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-4">
                    <h3 className="font-bold text-md text-gray-900 dark:text-white mb-2">P&L Chart</h3>
                    <PortfolioChart orders={orders} />
                </div>

                <div>
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">Open Positions ({positions.length})</h3>
                    {positions.length > 0 ? (
                        positions.map(pos => <PositionCard 
                            key={pos.id} 
                            position={pos}
                            isExpanded={expandedPositionId === pos.id}
                            onToggleExpand={() => handleToggleExpand(pos.id)}
                            onExit={() => handleExitPosition(pos)}
                        />)
                    ) : (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-5">No open positions.</p>
                    )}
                </div>
            </div>
            {positionToTrade && (
                <TradeModal
                    isOpen={!!positionToTrade}
                    onClose={() => setPositionToTrade(null)}
                    option={positionToTrade.option}
                    action={'SELL'}
                    indexName={positionToTrade.index}
                    initialQuantity={positionToTrade.quantity}
                />
            )}
        </div>
    );
};

export default HomeScreen;