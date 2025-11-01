
import React from 'react';
import { ATTACK_TYPES } from '../constants';

interface ControlPanelProps {
    selectedAttack: string;
    setSelectedAttack: (attack: string) => void;
    onStart: () => void;
    onReset: () => void;
    isRunning: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
    selectedAttack,
    setSelectedAttack,
    onStart,
    onReset,
    isRunning,
}) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 sm:p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-full sm:w-auto flex-grow">
                    <label htmlFor="attack-type" className="block text-sm font-medium text-gray-300 mb-1">
                        Select Attack Type
                    </label>
                    <select
                        id="attack-type"
                        value={selectedAttack}
                        onChange={(e) => setSelectedAttack(e.target.value)}
                        disabled={isRunning}
                        className="w-full bg-gray-900 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50"
                    >
                        {ATTACK_TYPES.map((attack) => (
                            <option key={attack} value={attack}>
                                {attack}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0 sm:self-end">
                    <button
                        onClick={onStart}
                        disabled={isRunning}
                        className="w-full sm:w-auto flex-1 sm:flex-none bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                        Simulate Attack
                    </button>
                    <button
                        onClick={onReset}
                        className="w-full sm:w-auto flex-1 sm:flex-none bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-md transition-colors duration-200"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};
