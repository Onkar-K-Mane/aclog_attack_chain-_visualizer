
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400">AClog</h1>
            <p className="mt-2 text-lg sm:text-xl text-gray-300">Attack Chain Construction Based on Log Correlation</p>
        </header>
    );
};
