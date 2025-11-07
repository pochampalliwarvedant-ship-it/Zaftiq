
import React, { useContext } from 'react';
import Header from '../components/Header';
import { AppContext } from '../context/AppContext';
import { Order, OrderStatus } from '../types';

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case OrderStatus.Executed:
                return 'text-green-500';
            case OrderStatus.Cancelled:
                return 'text-red-500';
            case OrderStatus.Pending:
                return 'text-yellow-500';
            default:
                return 'text-gray-500';
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm mb-2">
            <div className="flex justify-between items-start">
                <div>
                    <p className={`font-bold text-sm ${order.action === 'BUY' ? 'text-blue-500' : 'text-red-500'}`}>
                        {order.action} {order.index} {order.option.strikePrice} {order.option.type}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Qty: {order.quantity} @ ₹{order.price.toFixed(2)}
                    </p>
                </div>
                <p className={`text-xs font-semibold ${getStatusColor(order.status)}`}>{order.status}</p>
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                {new Date(order.timestamp).toLocaleString()}
            </div>
        </div>
    );
};

const OrdersScreen: React.FC = () => {
    const { orders } = useContext(AppContext);

    return (
        <div>
            <Header title="Order Book" />
            <div className="p-4">
                {orders.length > 0 ? (
                    orders.map(order => <OrderCard key={order.id} order={order} />)
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 mt-10">You haven't placed any orders yet.</p>
                )}
            </div>
        </div>
    );
};

export default OrdersScreen;
