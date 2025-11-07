
import { Index, IndexName, Option, OptionChainData } from '../types';

class MarketDataService {
    private indices: Record<IndexName, Index> = {
        [IndexName.NIFTY]: { name: IndexName.NIFTY, price: 22500, change: 0, changePercent: 0 },
        [IndexName.BANKNIFTY]: { name: IndexName.BANKNIFTY, price: 48000, change: 0, changePercent: 0 },
        [IndexName.FINNIFTY]: { name: IndexName.FINNIFTY, price: 21200, change: 0, changePercent: 0 },
    };

    private optionChains: Record<IndexName, OptionChainData> = {
        [IndexName.NIFTY]: this.generateOptionChain(IndexName.NIFTY, 22500, 50),
        [IndexName.BANKNIFTY]: this.generateOptionChain(IndexName.BANKNIFTY, 48000, 100),
        [IndexName.FINNIFTY]: this.generateOptionChain(IndexName.FINNIFTY, 21200, 50),
    };

    constructor() {
        setInterval(this.updateMarketData.bind(this), 2000);
    }

    private generateOptionChain(indexName: IndexName, underlyingPrice: number, strikeStep: number): OptionChainData {
        const options: Option[] = [];
        const startStrike = Math.floor(underlyingPrice / strikeStep) * strikeStep - 10 * strikeStep;

        for (let i = 0; i < 21; i++) {
            const strikePrice = startStrike + i * strikeStep;
            const intrinsicValueCE = Math.max(0, underlyingPrice - strikePrice);
            const intrinsicValuePE = Math.max(0, strikePrice - underlyingPrice);

            // Calls
            options.push(this.createMockOption(indexName, strikePrice, 'CE', intrinsicValueCE));
            // Puts
            options.push(this.createMockOption(indexName, strikePrice, 'PE', intrinsicValuePE));
        }

        return {
            expiryDate: '28 Mar 2024', // Mock expiry
            underlyingPrice,
            options,
        };
    }

    private createMockOption(indexName: IndexName, strikePrice: number, type: 'CE' | 'PE', intrinsicValue: number): Option {
        const timeValue = Math.random() * 50 + 5;
        const ltp = intrinsicValue + timeValue;
        const oiMultiplier = indexName === IndexName.BANKNIFTY ? 2 : 1;
        
        return {
            id: `${indexName}_${strikePrice}_${type}`,
            strikePrice,
            type,
            ltp,
            prevLtp: ltp,
            change: 0,
            changePercent: 0,
            iv: Math.random() * 20 + 10,
            oi: Math.floor(Math.random() * 50000 + 10000) * oiMultiplier,
            volume: Math.floor(Math.random() * 100000 + 20000) * oiMultiplier,
            bid: ltp - 0.05,
            ask: ltp + 0.05,
            greeks: {
                delta: Math.random(),
                gamma: Math.random() * 0.1,
                theta: -(Math.random() * 5),
                vega: Math.random() * 10,
            },
        };
    }

    private updateMarketData() {
        Object.values(this.indices).forEach(index => {
            const oldPrice = index.price;
            const change = (Math.random() - 0.5) * (index.price * 0.0005);
            index.price += change;
            index.change = index.price - oldPrice;
            index.changePercent = (index.change / oldPrice) * 100;

            const chain = this.optionChains[index.name];
            chain.underlyingPrice = index.price;
            chain.options.forEach(option => {
                option.prevLtp = option.ltp;
                const price_change = (Math.random() - 0.5) * (option.ltp * 0.01);
                option.ltp = Math.max(0.05, option.ltp + price_change);
                option.change = option.ltp - option.prevLtp;
                option.changePercent = option.prevLtp > 0 ? (option.change / option.prevLtp) * 100 : 0;
                option.oi += (Math.random() - 0.5) * 500;
                option.volume += Math.random() * 1000;
            });
        });
    }

    getIndices(): Index[] {
        return Object.values(this.indices);
    }
    
    getIndex(name: IndexName): Index {
        return this.indices[name];
    }

    getOptionChain(name: IndexName): OptionChainData {
        return this.optionChains[name];
    }

    getOptionById(optionId: string): Option | undefined {
        for (const indexName in this.optionChains) {
            const chain = this.optionChains[indexName as IndexName];
            const found = chain.options.find(opt => opt.id === optionId);
            if(found) return found;
        }
        return undefined;
    }
}

export const marketDataService = new MarketDataService();
