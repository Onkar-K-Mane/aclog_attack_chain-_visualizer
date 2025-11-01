
import React from 'react';
import type { AttackStep } from '../types';

interface AttackChainViewProps {
    chain: AttackStep[];
    currentStep: number;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const NumberIcon: React.FC<{ number: number }> = ({ number }) => (
    <span className="flex items-center justify-center w-6 h-6 text-sm font-bold">{number}</span>
);

export const AttackChainView: React.FC<AttackChainViewProps> = ({ chain, currentStep }) => {
    if (chain.length === 0) {
        return (
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 shadow-lg h-full flex items-center justify-center">
                <p className="text-gray-400">Waiting for simulation to start...</p>
            </div>
        );
    }
    
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-6 text-gray-200">Attack Chain Construction</h3>
            <div className="relative">
                {/* Dotted line */}
                <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-600 border-l-2 border-dashed border-gray-600"></div>

                {chain.map((step, index) => {
                    const isCompleted = currentStep > index + 1;
                    const isActive = currentStep === index + 1;
                    const isVisible = currentStep > index;

                    return (
                        <div key={step.step} className={`relative flex items-start mb-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                            <div className={`z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                                ${isCompleted ? 'bg-green-500 text-white' : ''}
                                ${isActive ? 'bg-cyan-500 text-white ring-4 ring-cyan-500/50' : ''}
                                ${!isCompleted && !isActive ? 'bg-gray-700 text-gray-300' : ''}
                            `}>
                                {isCompleted ? <CheckIcon /> : <NumberIcon number={step.step} />}
                            </div>
                            <div className="ml-6">
                                <h4 className={`font-bold text-lg ${isActive ? 'text-cyan-400' : 'text-gray-100'}`}>{step.name}</h4>
                                <p className="mt-1 text-gray-400">{step.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
