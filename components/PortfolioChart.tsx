import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Order } from '../types';

interface PortfolioChartProps {
    orders: Order[];
}

const PortfolioChart: React.FC<PortfolioChartProps> = ({ orders }) => {
    // This is a simplified P&L calculation for demonstration
    // FIX: The reduce accumulator `acc` is an array and does not have the `lastBuyPrice` property. A separate variable is now used to track the last buy price across iterations.
    let lastBuyPrice: number | undefined;
    const chartData = orders
        .filter(o => o.status === 'EXECUTED')
        .sort((a, b) => a.timestamp - b.timestamp)
        .reduce((acc, order) => {
            const pnl = order.action === 'SELL' ? (order.price - (lastBuyPrice || order.price)) * order.quantity - order.brokerage : -order.brokerage;
            const cumulativePnl = (acc.length > 0 ? acc[acc.length - 1].pnl : 0) + pnl;
            
            if (order.action === 'BUY') {
                lastBuyPrice = order.price;
            }
            
            acc.push({
                name: new Date(order.timestamp).toLocaleDateString(),
                pnl: cumulativePnl,
            });
            return acc;
        }, [] as {name: string; pnl: number;}[]);

    if (chartData.length === 0) {
        return <div className="text-center text-gray-500 dark:text-gray-400 py-10">No trading activity to display.</div>
    }

    return (
        <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                    <XAxis dataKey="name" stroke="rgba(128, 128, 128, 0.5)" tick={{ fontSize: 10 }} />
                    <YAxis stroke="rgba(128, 128, 128, 0.5)" tick={{ fontSize: 10 }} tickFormatter={(value) => `₹${value}`} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(30, 41, 59, 0.9)',
                            borderColor: 'rgba(128, 128, 128, 0.5)',
                            color: '#ffffff',
                            borderRadius: '0.5rem',
                        }}
                    />
                    <Legend wrapperStyle={{fontSize: "12px"}}/>
                    <Line type="monotone" dataKey="pnl" stroke="#00C853" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PortfolioChart;
