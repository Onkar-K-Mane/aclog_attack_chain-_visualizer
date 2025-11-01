
import React from 'react';
import type { AttackScenario } from '../types';

interface ResultsPanelProps {
    scenario: AttackScenario;
}

const ShieldCheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 inline-block text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 20.944a11.955 11.955 0 009 2.056c3.924 0 7.394-1.92 9-4.85V12.1A12 12 0 0021 8.016z" />
    </svg>
);

const LightbulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 inline-block text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);


export const ResultsPanel: React.FC<ResultsPanelProps> = ({ scenario }) => {
    return (
        <div className="bg-gray-800/50 border border-cyan-500/50 rounded-lg p-6 shadow-lg h-full animate-fade-in">
             <h3 className="text-xl font-semibold mb-4 text-gray-200 flex items-center">
                <ShieldCheckIcon />
                Analysis Complete
            </h3>
            <div className="space-y-4">
                 <div>
                    <h4 className="font-bold text-gray-300">Attack Identified:</h4>
                    <p className="text-cyan-400 text-lg font-semibold">{scenario.name}</p>
                </div>
                <div className="bg-gray-900/50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-300 flex items-center">
                        <LightbulbIcon />
                        Prediction
                    </h4>
                    <p className="text-yellow-300 mt-1">{scenario.prediction}</p>
                </div>
            </div>
        </div>
    );
};
