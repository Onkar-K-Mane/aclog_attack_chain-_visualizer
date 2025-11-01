
export interface LogData {
    time: number;
    cpu: number;
    memory: number;
    network: number;
}

export interface AttackStep {
    step: number;
    name: string;
    description: string;
    syslogs: string[];
}

export interface AttackScenario {
    name: string;
    description: string;
    chain: AttackStep[];
    prediction: string;
}
