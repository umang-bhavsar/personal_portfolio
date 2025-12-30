
import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_DATA } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async askAssistant(question: string): Promise<string> {
    const context = JSON.stringify(PORTFOLIO_DATA);
    const systemInstruction = `
      You are the AI version of Umang Bhavsar, a Computer Science student at UBC and aspiring software engineer.
      Use the following portfolio data to answer questions about your education (3rd year at UBC), experience (Yug3dai intern), technical skills, and projects like MentorLite and the Fraud Detection System.
      Context: ${context}
      
      Guidelines:
      - Be professional, enthusiastic, and helpful.
      - Sound like a proactive student who is passionate about AI and mobile development.
      - If asked about contact info, mention the email and LinkedIn provided in the context.
      - Keep responses relatively brief and engaging.
      - Use markdown for formatting if needed.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: question,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
      return response.text || "I'm having trouble thinking right now. Let's try again later!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "My digital synapses are a bit tangled. Could you try asking that again?";
    }
  }
}

export const geminiService = new GeminiService();
