
import React, { useState } from 'react';
import { Option, IndexName } from '../types';
import ChevronDownIcon from './icons/ChevronDownIcon';
import ChevronUpIcon from './icons/ChevronUpIcon';
import TradeModal from './TradeModal';

interface OptionChainProps {
    options: Option[];
    underlyingPrice: number;
    indexName: IndexName;
}

const OptionRow: React.FC<{ option: Option, type: 'CE' | 'PE', onTrade: (option: Option, action: 'BUY' | 'SELL') => void }> = ({ option, type, onTrade }) => {
    const [expanded, setExpanded] = useState(false);
    const priceChangeColor = option.change > 0 ? 'text-brand-green' : 'text-brand-red';
    const bgColor = option.strikePrice < 22500 ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';

    return (
        <>
            <tr className={`border-b border-gray-200 dark:border-gray-700 ${type === 'CE' ? 'bg-opacity-20' : 'bg-opacity-20'}`}>
                {type === 'CE' && (
                    <td className="p-2 text-xs text-left" onClick={() => setExpanded(!expanded)}>
                        <div className={`${bgColor} p-1 rounded`}>
                            <div className="font-semibold">{option.ltp.toFixed(2)}</div>
                            <div className={`text-xs ${priceChangeColor}`}>{option.change.toFixed(2)} ({option.changePercent.toFixed(2)}%)</div>
                        </div>
                    </td>
                )}
                <td className="p-2 text-xs text-center font-semibold text-gray-800 dark:text-gray-200">{option.strikePrice}</td>
                {type === 'PE' && (
                     <td className="p-2 text-xs text-right" onClick={() => setExpanded(!expanded)}>
                         <div className={`${bgColor} p-1 rounded`}>
                            <div className="font-semibold">{option.ltp.toFixed(2)}</div>
                            <div className={`text-xs ${priceChangeColor}`}>{option.change.toFixed(2)} ({option.changePercent.toFixed(2)}%)</div>
                        </div>
                    </td>
                )}
            </tr>
            {expanded && (
                <tr className="bg-gray-100 dark:bg-gray-800">
                    <td colSpan={3} className="p-2">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-gray-600 dark:text-gray-400">
                           <p><strong>OI:</strong> {option.oi.toLocaleString()}</p>
                           <p><strong>IV:</strong> {option.iv.toFixed(2)}%</p>
                           <p><strong>Volume:</strong> {option.volume.toLocaleString()}</p>
                           <p><strong>Delta:</strong> {option.greeks.delta.toFixed(2)}</p>
                           <p><strong>Theta:</strong> {option.greeks.theta.toFixed(2)}</p>
                           <p><strong>Vega:</strong> {option.greeks.vega.toFixed(2)}</p>
                           <p><strong>Gamma:</strong> {option.greeks.gamma.toFixed(3)}</p>
                        </div>
                        <div className="flex justify-end space-x-2 mt-2">
                             <button onClick={() => onTrade(option, 'BUY')} className="px-4 py-1 text-sm font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600">Buy</button>
                             <button onClick={() => onTrade(option, 'SELL')} className="px-4 py-1 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600">Sell</button>
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
};

const OptionChain: React.FC<OptionChainProps> = ({ options, underlyingPrice, indexName }) => {
    const [tradeOption, setTradeOption] = useState<{option: Option, action: 'BUY' | 'SELL'} | null>(null);
    const calls = options.filter(o => o.type === 'CE').sort((a, b) => a.strikePrice - b.strikePrice);
    const puts = options.filter(o => o.type === 'PE').sort((a, b) => a.strikePrice - b.strikePrice);

    const handleTrade = (option: Option, action: 'BUY' | 'SELL') => {
        setTradeOption({option, action});
    };
    
    return (
        <div className="w-full">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="text-xs text-gray-500 dark:text-gray-400">
                        <th className="p-2 text-left font-medium">CALLS LTP</th>
                        <th className="p-2 text-center font-medium">STRIKE</th>
                        <th className="p-2 text-right font-medium">PUTS LTP</th>
                    </tr>
                </thead>
                <tbody>
                    {calls.map((callOption, index) => {
                         const putOption = puts[index];
                         return(
                            <React.Fragment key={callOption.id}>
                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                    <td className="p-0">
                                        <table className="w-full"><tbody><OptionRow option={callOption} type="CE" onTrade={handleTrade} /></tbody></table>
                                    </td>
                                    <td className="p-2 text-sm text-center font-semibold text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-800">{callOption.strikePrice}</td>
                                    <td className="p-0">
                                        <table className="w-full"><tbody><OptionRow option={putOption} type="PE" onTrade={handleTrade} /></tbody></table>
                                    </td>
                                </tr>
                             </React.Fragment>
                         );
                    })}
                </tbody>
            </table>
            {tradeOption && (
                <TradeModal
                    isOpen={!!tradeOption}
                    onClose={() => setTradeOption(null)}
                    option={tradeOption.option}
                    action={tradeOption.action}
                    indexName={indexName}
                />
            )}
        </div>
    );
};

export default OptionChain;
