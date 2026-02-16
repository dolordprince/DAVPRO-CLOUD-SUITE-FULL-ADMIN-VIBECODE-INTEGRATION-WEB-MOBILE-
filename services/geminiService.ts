
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initialize GoogleGenAI with a named parameter as per guidelines.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async analyzeFiles(fileList: string[], query: string): Promise<string> {
    try {
      // Use ai.models.generateContent directly with model name and content.
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `
          You are the DAVPRO Vault Assistant. The user has the following files: ${fileList.join(', ')}.
          User Request: ${query}.
          Provide a professional, concise response. Mention end-to-end encryption if relevant.
        `,
        config: {
          temperature: 0.7,
        },
      });
      // Correctly access the .text property of GenerateContentResponse.
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "An error occurred while connecting to the AI assistant.";
    }
  }

  async getVaultInsights(stats: { used: number; total: number; filesCount: number }): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `
          Analyze vault stats: Used ${stats.used}GB/${stats.total}GB, ${stats.filesCount} files. All AES-256 encrypted.
          Generate a 2-sentence executive security summary.
        `,
      });
      // Access response text property directly.
      return response.text || "Security systems nominal.";
    } catch (error) {
      return "Status summary currently unavailable.";
    }
  }
}

export const geminiService = new GeminiService();
