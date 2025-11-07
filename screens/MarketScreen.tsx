
import React, { useState } from 'react';
import Header from '../components/Header';
import { useMarketData } from '../hooks/useMarketData';
import { Index, IndexName } from '../types';
import OptionChain from '../components/OptionChain';
import ArrowUpIcon from '../components/icons/ArrowUpIcon';
import ArrowDownIcon from '../components/icons/ArrowDownIcon';

const IndexCard: React.FC<{ index: Index; isActive: boolean; onClick: () => void }> = ({ index, isActive, onClick }) => {
    const isUp = index.change >= 0;
    const activeClasses = isActive ? 'bg-brand-green text-white' : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white';
    const changeColor = isActive ? 'text-white' : isUp ? 'text-brand-green' : 'text-brand-red';

    return (
        <button onClick={onClick} className={`p-3 rounded-lg shadow-sm w-full text-left transition-all duration-200 ${activeClasses}`}>
            <p className="font-bold text-sm">{index.name}</p>
            <p className="font-semibold text-lg">{index.price.toFixed(2)}</p>
            <div className={`flex items-center text-xs space-x-1 ${changeColor}`}>
                {isUp ? <ArrowUpIcon /> : <ArrowDownIcon />}
                <span>{index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)</span>
            </div>
        </button>
    );
};

const MarketScreen: React.FC = () => {
    const { indices, optionChains } = useMarketData();
    const [activeIndex, setActiveIndex] = useState<IndexName>(IndexName.NIFTY);

    const activeChain = optionChains[activeIndex];

    return (
        <div>
            <Header title="Market Watch" />
            <div className="p-4">
                <div className="grid grid-cols-3 gap-3 mb-4">
                    {indices.map(index => (
                        <IndexCard 
                            key={index.name} 
                            index={index} 
                            isActive={activeIndex === index.name} 
                            onClick={() => setActiveIndex(index.name)}
                        />
                    ))}
                </div>
            </div>
            {activeChain && <OptionChain options={activeChain.options} underlyingPrice={activeChain.underlyingPrice} indexName={activeIndex}/>}
        </div>
    );
};

export default MarketScreen;
