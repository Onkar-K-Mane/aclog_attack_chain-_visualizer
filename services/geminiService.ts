
import { GoogleGenAI, Type } from "@google/genai";
import type { AttackScenario } from '../types';

// Ensure the API key is available. In a real environment, this would be more robust.
if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const attackStepSchema = {
    type: Type.OBJECT,
    properties: {
        step: { type: Type.INTEGER, description: "Sequential step number, starting from 1." },
        name: { type: Type.STRING, description: "A short, descriptive name for the attack step (e.g., 'Initial Compromise')." },
        description: { type: Type.STRING, description: "A brief one-sentence explanation of what happens in this step." },
        syslogs: {
            type: Type.ARRAY,
            description: "An array of 3-5 realistic, example syslog entries corresponding to this attack step.",
            items: { type: Type.STRING }
        }
    },
    required: ["step", "name", "description", "syslogs"]
};

const attackScenarioSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING, description: "The name of the attack being described." },
        description: { type: Type.STRING, description: "A short, one-paragraph overview of the entire attack scenario." },
        chain: {
            type: Type.ARRAY,
            description: "An array of attack steps, ordered sequentially, representing the attack chain. Should contain 3 to 5 steps.",
            items: attackStepSchema
        },
        prediction: { type: Type.STRING, description: "Based on the final step, a prediction of the attacker's ultimate goal or next major action." }
    },
    required: ["name", "description", "chain", "prediction"]
};

export const generateAttackScenario = async (attackType: string): Promise<AttackScenario> => {
    const prompt = `
        You are a cybersecurity expert specializing in threat intelligence.
        Generate a plausible, simplified cyber attack scenario for a "${attackType}" attack.
        The scenario should follow a logical progression of 3 to 5 steps, from initial access to final objective.
        For each step, provide a clear name, a brief description, and a few realistic syslog examples.
        Finally, provide a prediction for the attacker's next logical goal after the last step in the chain.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: attackScenarioSchema,
                temperature: 0.7,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedScenario: AttackScenario = JSON.parse(jsonText);
        
        // Basic validation
        if (!parsedScenario.name || !parsedScenario.chain || parsedScenario.chain.length === 0) {
            throw new Error("Invalid scenario structure received from API.");
        }
        
        return parsedScenario;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to communicate with the generative model. Please ensure your API key is valid.");
    }
};
