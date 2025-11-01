
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ControlPanel } from './components/ControlPanel';
import { LogMonitor } from './components/LogMonitor';
import { AttackChainView } from './components/AttackChainView';
import { SyslogDetails } from './components/SyslogDetails';
import { ResultsPanel } from './components/ResultsPanel';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { AttackScenario, AttackStep, LogData } from './types';
import { generateAttackScenario } from './services/geminiService';
import { ATTACK_TYPES } from './constants';

const App: React.FC = () => {
    const [simulationState, setSimulationState] = useState<'idle' | 'running' | 'finished'>('idle');
    const [selectedAttack, setSelectedAttack] = useState<string>(ATTACK_TYPES[0]);
    const [attackScenario, setAttackScenario] = useState<AttackScenario | null>(null);
    const [logData, setLogData] = useState<LogData[]>([]);
    const [currentStep, setCurrentStep] = useState<number>(-1);
    const [error, setError] = useState<string | null>(null);

    const resetSimulation = useCallback(() => {
        setSimulationState('idle');
        setAttackScenario(null);
        setLogData([]);
        setCurrentStep(-1);
        setError(null);
    }, []);

    const startSimulation = useCallback(async () => {
        resetSimulation();
        setSimulationState('running');

        try {
            const scenario = await generateAttackScenario(selectedAttack);
            setAttackScenario(scenario);
            setCurrentStep(0);
        } catch (err) {
            console.error(err);
            setError('Failed to generate attack scenario. Please check your API key and try again.');
            setSimulationState('idle');
        }
    }, [selectedAttack, resetSimulation]);

    useEffect(() => {
        let logInterval: number;
        if (simulationState === 'running' && attackScenario) {
            const baseCpu = 20;
            const baseMem = 40;
            const baseNet = 10;
            
            logInterval = window.setInterval(() => {
                setLogData(prev => {
                    const lastData = prev[prev.length - 1] || { time: 0, cpu: baseCpu, memory: baseMem, network: baseNet };
                    const time = lastData.time + 1;
                    
                    let cpuSpike = 0;
                    let memSpike = 0;
                    let netSpike = 0;

                    if (currentStep > -1 && attackScenario.chain.length > 0) {
                        const stepIndex = Math.floor((currentStep / (attackScenario.chain.length + 1)) * 5); // simple mapping
                         if (time > stepIndex * 5 && time < (stepIndex + 2) * 5) {
                            cpuSpike = Math.random() * 30 + 10;
                            memSpike = Math.random() * 20;
                            netSpike = Math.random() * 50 + 20;
                        }
                    }

                    return [...prev.slice(-29), {
                        time,
                        cpu: baseCpu + (Math.random() * 10) + cpuSpike,
                        memory: baseMem + (Math.random() * 5) + memSpike,
                        network: baseNet + (Math.random() * 15) + netSpike,
                    }];
                });
            }, 1000);
        }
        return () => clearInterval(logInterval);
    }, [simulationState, attackScenario, currentStep]);

    useEffect(() => {
        let stepInterval: number;
        if (currentStep > -1 && attackScenario && currentStep <= attackScenario.chain.length) {
            stepInterval = window.setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 2500);
        } else if (attackScenario && currentStep > attackScenario.chain.length) {
             setSimulationState('finished');
        }
        return () => clearTimeout(stepInterval);
    }, [currentStep, attackScenario]);

    const selectedStepDetails: AttackStep | null = 
        attackScenario && currentStep > 0 && currentStep <= attackScenario.chain.length
        ? attackScenario.chain[currentStep - 1]
        : null;

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <Header />
                <main className="mt-8">
                    <ControlPanel
                        selectedAttack={selectedAttack}
                        setSelectedAttack={setSelectedAttack}
                        onStart={startSimulation}
                        onReset={resetSimulation}
                        isRunning={simulationState === 'running'}
                    />
                    
                    {error && <div className="mt-4 p-4 bg-red-800/50 text-red-200 border border-red-700 rounded-lg">{error}</div>}

                    {simulationState === 'idle' && !error && (
                        <div className="mt-8 text-center text-gray-400 p-8 border-2 border-dashed border-gray-700 rounded-lg">
                            <h2 className="text-2xl font-semibold">Welcome to AClog Visualizer</h2>
                            <p className="mt-2 max-w-2xl mx-auto">Select an attack type and click "Simulate Attack" to begin the analysis. The system will use Gemini to generate a realistic attack scenario and visualize the log correlation and chain construction process.</p>
                        </div>
                    )}

                    {(simulationState === 'running' || simulationState === 'finished') && (
                        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-3">
                                <LogMonitor data={logData} />
                            </div>
                            <div className="lg:col-span-2">
                                <AttackChainView chain={attackScenario?.chain || []} currentStep={currentStep} />
                            </div>
                            <div>
                                {simulationState === 'running' && !selectedStepDetails && <div className="h-full flex items-center justify-center bg-gray-800/50 border border-gray-700 rounded-lg p-4"><LoadingSpinner text="Analyzing..."/></div>}
                                {selectedStepDetails && <SyslogDetails step={selectedStepDetails} />}
                                {simulationState === 'finished' && attackScenario && <ResultsPanel scenario={attackScenario} />}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;
