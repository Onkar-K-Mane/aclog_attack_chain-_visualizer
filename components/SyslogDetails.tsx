
import React from 'react';
import type { AttackStep } from '../types';

interface SyslogDetailsProps {
    step: AttackStep;
}

const TerminalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.293 2.293a1 1 0 011.414 0L8 8.586l1.293-1.293a1 1 0 111.414 1.414L9.414 10l1.293 1.293a1 1 0 01-1.414 1.414L8 11.414l-1.293 1.293a1 1 0 01-1.414-1.414L6.586 10 5.293 8.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


export const SyslogDetails: React.FC<SyslogDetailsProps> = ({ step }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 shadow-lg h-full animate-fade-in">
            <h3 className="text-lg font-semibold mb-3 text-cyan-400 flex items-center">
                <TerminalIcon />
                Correlated Syslogs: Step {step.step}
            </h3>
            <div className="bg-black/50 rounded-md p-3 max-h-80 overflow-y-auto">
                <code className="text-sm font-mono text-green-400 whitespace-pre-wrap">
                    {step.syslogs.map((log, index) => (
                        <p key={index} className="mb-1 leading-tight">{log}</p>
                    ))}
                </code>
            </div>
        </div>
    );
};
