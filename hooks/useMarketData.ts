
import { useState, useEffect } from 'react';
import { marketDataService } from '../services/marketDataService';
import { Index, OptionChainData, IndexName } from '../types';

export const useMarketData = () => {
    const [indices, setIndices] = useState<Index[]>(marketDataService.getIndices());
    const [optionChains, setOptionChains] = useState<{ [key in IndexName]: OptionChainData }>({
        [IndexName.NIFTY]: marketDataService.getOptionChain(IndexName.NIFTY),
        [IndexName.BANKNIFTY]: marketDataService.getOptionChain(IndexName.BANKNIFTY),
        [IndexName.FINNIFTY]: marketDataService.getOptionChain(IndexName.FINNIFTY),
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setIndices([...marketDataService.getIndices()]);
            setOptionChains({
                [IndexName.NIFTY]: { ...marketDataService.getOptionChain(IndexName.NIFTY) },
                [IndexName.BANKNIFTY]: { ...marketDataService.getOptionChain(IndexName.BANKNIFTY) },
                [IndexName.FINNIFTY]: { ...marketDataService.getOptionChain(IndexName.FINNIFTY) },
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return { indices, optionChains };
};
