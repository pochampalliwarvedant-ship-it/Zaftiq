// FIX: Removed self-import of 'Screen' which was causing a conflict with its own declaration.

export enum IndexName {
    NIFTY = 'NIFTY',
    BANKNIFTY = 'BANKNIFTY',
    FINNIFTY = 'FINNIFTY',
}

export interface Index {
    name: IndexName;
    price: number;
    change: number;
    changePercent: number;
}

export interface Option {
    id: string;
    strikePrice: number;
    type: 'CE' | 'PE'; // Call or Put
    ltp: number; // Last Traded Price
    prevLtp: number;
    change: number;
    changePercent: number;
    iv: number; // Implied Volatility
    oi: number; // Open Interest
    volume: number;
    bid: number;
    ask: number;
    greeks: {
        delta: number;
        gamma: number;
        theta: number;
        vega: number;
    };
}

export interface OptionChainData {
    expiryDate: string;
    underlyingPrice: number;
    options: Option[];
}

export enum OrderType {
    Market = 'MARKET',
    Limit = 'LIMIT',
}

export enum OrderStatus {
    Pending = 'PENDING',
    Executed = 'EXECUTED',
    Cancelled = 'CANCELLED',
}

export interface Order {
    id: string;
    option: Option;
    index: IndexName;
    action: 'BUY' | 'SELL';
    quantity: number;
    price: number;
    orderType: OrderType;
    status: OrderStatus;
    timestamp: number;
    brokerage: number;
    turnover: number;
}

export interface Position {
    id: string;
    option: Option;
    index: IndexName;
    quantity: number;
    avgPrice: number;
    ltp: number;
    pnl: number;
}

export interface Transaction {
    id: string;
    type: 'DEPOSIT' | 'WITHDRAWAL' | 'BROKERAGE';
    amount: number;
    timestamp: number;
    description: string;
}

export interface Wallet {
    balance: number;
    withdrawable: number;
    transactions: Transaction[];
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatarUrl: string;
}

export enum Screen {
    Home = 'Home',
    Market = 'Market',
    Orders = 'Orders',
    Wallet = 'Wallet',
    Profile = 'Profile',
}

export type AccountType = 'demo' | 'real';

export type NotificationType = 'success' | 'error' | 'info';

export interface Notification {
    message: string;
    type: NotificationType;
}