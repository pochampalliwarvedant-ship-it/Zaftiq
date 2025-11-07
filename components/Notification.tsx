import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Notification: React.FC = () => {
    const { notification } = useContext(AppContext);

    if (!notification) {
        return null;
    }

    const baseClasses = "fixed top-4 left-1/2 -translate-x-1/2 w-11/12 max-w-sm p-4 rounded-lg shadow-lg text-white text-sm font-semibold z-50 transition-transform duration-300";
    const typeClasses = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
    };

    const animationClass = notification ? 'translate-y-0' : '-translate-y-20';

    return (
        <div className={`${baseClasses} ${typeClasses[notification.type]} ${animationClass}`}>
            {notification.message}
        </div>
    );
};

export default Notification;