import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { User, Wallet, Order, Position, OrderStatus, OrderType, IndexName, Option, Transaction, AccountType, Notification, NotificationType } from '../types';
import { MOCK_USER } from '../constants';
import { marketDataService } from '../services/marketDataService';
import { BROKERAGE_FEE_PER_ORDER } from '../constants';

interface AppContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: User | null;
    theme: 'light' | 'dark';
    accountType: AccountType;
    wallet: Wallet;
    orders: Order[];
    positions: Position[];
    notification: Notification | null;
    login: (email: string, pass: string) => Promise<boolean>;
    logout: () => void;
    signUp: (name: string, email: string, pass: string) => Promise<boolean>;
    sendPasswordReset: (email: string) => Promise<void>;
    toggleTheme: () => void;
    switchAccountType: (type: AccountType) => void;
    showNotification: (message: string, type: NotificationType) => void;
    placeOrder: (orderData: {
        option: Option;
        index: IndexName;
        action: 'BUY' | 'SELL';
        quantity: number;
        price: number;
        orderType: OrderType;
    }) => void;
    addFunds: (amount: number) => void;
    requestWithdrawal: (amount: number, upiId: string) => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

interface AppContextProviderProps {
    children: ReactNode;
}

const initialDemoWallet: Wallet = { balance: 100000, withdrawable: 100000, transactions: [] };
const initialRealWallet: Wallet = { balance: 0, withdrawable: 0, transactions: [] };

export const AppContextProvider: React.FC<AppContextProviderProps> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<User | null>(null);
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [accountType, setAccountType] = useState<AccountType>('demo');
    const [notification, setNotification] = useState<Notification | null>(null);

    // State for Demo Account
    const [demoOrders, setDemoOrders] = useState<Order[]>([]);
    const [demoPositions, setDemoPositions] = useState<Position[]>([]);
    const [demoWallet, setDemoWallet] = useState<Wallet>(initialDemoWallet);

    // State for Real Account
    const [realOrders, setRealOrders] = useState<Order[]>([]);
    const [realPositions, setRealPositions] = useState<Position[]>([]);
    const [realWallet, setRealWallet] = useState<Wallet>(initialRealWallet);


    useEffect(() => {
        // Simulate checking for an existing session
        setTimeout(() => {
            const storedAuth = localStorage.getItem('isAuthenticated');
            if (storedAuth === 'true') {
                setIsAuthenticated(true);
                setUser(MOCK_USER);
            }
            setIsLoading(false);
        }, 1500);
        
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            setTheme(storedTheme);
        }

        const storedAccountType = localStorage.getItem('accountType');
        if (storedAccountType === 'demo' || storedAccountType === 'real') {
            setAccountType(storedAccountType);
        }
    }, []);
    
    // Update position PNL based on market data for the active account
    useEffect(() => {
        const interval = setInterval(() => {
            const setPositions = accountType === 'demo' ? setDemoPositions : setRealPositions;
            setPositions(currentPositions => {
                return currentPositions.map(pos => {
                    const latestOptionData = marketDataService.getOptionById(pos.option.id);
                    if (latestOptionData) {
                        const ltp = latestOptionData.ltp;
                        const pnl = (ltp - pos.avgPrice) * pos.quantity;
                        return { ...pos, ltp, pnl };
                    }
                    return pos;
                });
            });
        }, 2000);

        return () => clearInterval(interval);
    }, [accountType]);
    
    const showNotification = (message: string, type: NotificationType) => {
        setNotification({ message, type });
        setTimeout(() => {
            setNotification(null);
        }, 3000);
    };

    const login = async (email: string, pass: string): Promise<boolean> => {
        setIsLoading(true);
        return new Promise(resolve => {
            setTimeout(() => {
                const storedUsers = JSON.parse(localStorage.getItem('users') || '{}');
                const mockUserMatch = email === MOCK_USER.email && pass === 'password123';
                const registeredUserMatch = storedUsers[email] && storedUsers[email].password === pass;

                if (mockUserMatch || registeredUserMatch) {
                    setIsAuthenticated(true);
                    const userData = mockUserMatch ? MOCK_USER : storedUsers[email].user;
                    setUser(userData);
                    localStorage.setItem('isAuthenticated', 'true');
                    localStorage.setItem('currentUser', JSON.stringify(userData));
                    resolve(true);
                } else {
                    resolve(false);
                }
                setIsLoading(false);
            }, 1000);
        });
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('currentUser');
        setAccountType('demo'); // Reset to demo on logout
    };

    const signUp = async (name: string, email: string, pass: string): Promise<boolean> => {
        setIsLoading(true);
        return new Promise(resolve => {
            setTimeout(() => {
                const storedUsers = JSON.parse(localStorage.getItem('users') || '{}');
                if (storedUsers[email] || email === MOCK_USER.email) {
                    resolve(false); // User already exists
                    setIsLoading(false);
                    return;
                }

                const newUser = { id: `user_${Date.now()}`, name, email, avatarUrl: `https://i.pravatar.cc/150?u=${email}` };
                storedUsers[email] = { password: pass, user: newUser };
                localStorage.setItem('users', JSON.stringify(storedUsers));

                setIsAuthenticated(true);
                setUser(newUser);
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                setAccountType('demo'); // Default new users to demo
                resolve(true);
                setIsLoading(false);
            }, 1000);
        });
    };

    const sendPasswordReset = async (email: string): Promise<void> => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log(`Password reset link sent to ${email}`);
                resolve();
            }, 1000);
        });
    }

    const toggleTheme = () => {
        setTheme(prevTheme => {
            const newTheme = prevTheme === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', newTheme);
            return newTheme;
        });
    };

    const switchAccountType = (type: AccountType) => {
        setAccountType(type);
        localStorage.setItem('accountType', type);
    };
    
    const addTransaction = (type: 'DEPOSIT' | 'WITHDRAWAL' | 'BROKERAGE', amount: number, description: string) => {
        const newTransaction: Transaction = {
            id: `txn_${Date.now()}`,
            type,
            amount,
            timestamp: Date.now(),
            description,
        };
        const setWallet = accountType === 'demo' ? setDemoWallet : setRealWallet;
        setWallet(w => ({ ...w, transactions: [newTransaction, ...w.transactions] }));
    };

    const placeOrder = (orderData: {
        option: Option;
        index: IndexName;
        action: 'BUY' | 'SELL';
        quantity: number;
        price: number;
        orderType: OrderType;
    }) => {
        const setOrders = accountType === 'demo' ? setDemoOrders : setRealOrders;
        const setWallet = accountType === 'demo' ? setDemoWallet : setRealWallet;
        const setPositions = accountType === 'demo' ? setDemoPositions : setRealPositions;

        const executedPrice = orderData.orderType === OrderType.Market ? orderData.option.ltp : orderData.price;
        const turnover = orderData.quantity * executedPrice;
        const brokerage = BROKERAGE_FEE_PER_ORDER; // Fixed 50 Rs brokerage
        
        const newOrder: Order = {
            id: `ord_${Date.now()}`, ...orderData, price: executedPrice, status: OrderStatus.Executed,
            timestamp: Date.now(), brokerage, turnover,
        };
        setOrders(prev => [newOrder, ...prev]);
        showNotification(`Order to ${orderData.action} ${orderData.quantity} ${orderData.index} ${orderData.option.strikePrice} ${orderData.option.type} executed!`, 'success');

        if (orderData.action === 'BUY') {
            const totalCost = turnover + brokerage;
            setWallet(w => ({ balance: w.balance - totalCost, withdrawable: w.withdrawable - totalCost, transactions: w.transactions }));
            addTransaction('BROKERAGE', brokerage, `Brokerage for BUY ${orderData.quantity} ${orderData.option.id}`);
        } else {
            const totalCredit = turnover - brokerage;
             setWallet(w => ({ balance: w.balance + totalCredit, withdrawable: w.withdrawable + totalCredit, transactions: w.transactions }));
            addTransaction('BROKERAGE', brokerage, `Brokerage for SELL ${orderData.quantity} ${orderData.option.id}`);
        }
        
        setPositions(prev => {
            const existingPosition = prev.find(p => p.option.id === orderData.option.id);
            if (existingPosition) {
                const newQuantity = existingPosition.quantity + (orderData.action === 'BUY' ? orderData.quantity : -orderData.quantity);
                if (newQuantity > 0) {
                    const newAvgPrice = ((existingPosition.avgPrice * existingPosition.quantity) + (executedPrice * orderData.quantity)) / newQuantity;
                    return prev.map(p => p.id === existingPosition.id ? { ...p, quantity: newQuantity, avgPrice: newAvgPrice } : p);
                } else {
                    return prev.filter(p => p.id !== existingPosition.id);
                }
            } else {
                if (orderData.action === 'BUY') {
                    const newPosition: Position = {
                        id: `pos_${Date.now()}`, option: orderData.option, index: orderData.index,
                        quantity: orderData.quantity, avgPrice: executedPrice, ltp: orderData.option.ltp, pnl: 0,
                    };
                    return [...prev, newPosition];
                }
            }
            return prev;
        });
    };

    const addFunds = (amount: number) => {
        const setWallet = accountType === 'demo' ? setDemoWallet : setRealWallet;
        setWallet(w => ({
            balance: w.balance + amount,
            withdrawable: w.withdrawable + amount,
            transactions: w.transactions
        }));
        addTransaction('DEPOSIT', amount, 'Funds added to wallet');
        showNotification(`₹${amount.toLocaleString()} added to your ${accountType} wallet.`, 'success');
    };
    
    const requestWithdrawal = (amount: number, upiId: string) => {
        const setWallet = accountType === 'demo' ? setDemoWallet : setRealWallet;
        const currentWallet = accountType === 'demo' ? demoWallet : realWallet;
        
        if (amount > currentWallet.withdrawable) {
            showNotification("Withdrawal amount exceeds available funds.", 'error');
            return;
        }
        setWallet(w => ({
            balance: w.balance - amount,
            withdrawable: w.withdrawable - amount,
            transactions: w.transactions
        }));
        addTransaction('WITHDRAWAL', amount, `Withdrawal requested to ${upiId}`);
        showNotification(`Withdrawal of ₹${amount.toLocaleString()} requested.`, 'success');
    };

    const value = {
        isAuthenticated, isLoading, user, theme, accountType,
        wallet: accountType === 'demo' ? demoWallet : realWallet,
        orders: accountType === 'demo' ? demoOrders : realOrders,
        positions: accountType === 'demo' ? demoPositions : realPositions,
        notification,
        login, logout, signUp, sendPasswordReset, toggleTheme, switchAccountType,
        showNotification, placeOrder, addFunds, requestWithdrawal,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};