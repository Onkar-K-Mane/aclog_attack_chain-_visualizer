
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { LogData } from '../types';

interface LogMonitorProps {
    data: LogData[];
}

export const LogMonitor: React.FC<LogMonitorProps> = ({ data }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 pt-8 shadow-lg h-96">
            <h3 className="text-xl font-semibold mb-4 text-center text-gray-200 -mt-4">System Log Monitor</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                    <XAxis dataKey="time" stroke="#A0AEC0" unit="s" />
                    <YAxis stroke="#A0AEC0" unit="%" />
                    <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
                    <Legend wrapperStyle={{ color: '#E2E8F0' }} />
                    <Line type="monotone" dataKey="cpu" stroke="#F56565" strokeWidth={2} dot={false} name="CPU %" />
                    <Line type="monotone" dataKey="memory" stroke="#4299E1" strokeWidth={2} dot={false} name="Memory %" />
                    <Line type="monotone" dataKey="network" stroke="#48BB78" strokeWidth={2} dot={false} name="Network (Mbps)" unit="" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
