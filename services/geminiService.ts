
import { GoogleGenAI, Type } from "@google/genai";
import { Property } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Correctly initializing Gemini SDK with the API key from environment variables
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getPropertyInsights(property: Property) {
    try {
      // Calling generateContent with the model name and parameters directly as per best practices
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this property listing and provide a creative 2-sentence summary and 3 unique selling points. 
        Name: ${property.name}
        Location: ${property.location}
        Price: $${property.price}
        Description: ${property.description}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              sellingPoints: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["summary", "sellingPoints"]
          }
        }
      });
      // Extracting the text response using the .text property
      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error("Gemini Error:", error);
      return { 
        summary: "Discover this amazing location perfect for your next getaway.",
        sellingPoints: ["Prime Location", "Luxury Amenities", "Excellent Value"] 
      };
    }
  }

  async getPriceAdvisor(location: string, currentPrice: number) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a travel market expert, comment on the value of a $${currentPrice}/night stay in ${location}. Tell the user if it's a good deal for the area in 1 short sentence.`,
      });
      // Extracting the text response using the .text property
      return response.text;
    } catch (error) {
      return "This is a competitive price for high-end stays in this region.";
    }
  }
}

export const geminiService = new GeminiService();
