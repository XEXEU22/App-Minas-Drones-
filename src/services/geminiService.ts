import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateQuoteEstimate(data: {
  serviceType: string;
  area: string;
  location: string;
  description: string;
}) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a professional drone service quote estimate for the following project:
      Service: ${data.serviceType}
      Area: ${data.area}
      Location: ${data.location}
      Description: ${data.description}
      
      Return the response in JSON format with the following structure:
      {
        "flightOperation": number,
        "dataProcessing": number,
        "technicalReport": number,
        "total": number,
        "availabilityMessage": "string",
        "validityDays": number
      }`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            flightOperation: { type: Type.NUMBER },
            dataProcessing: { type: Type.NUMBER },
            technicalReport: { type: Type.NUMBER },
            total: { type: Type.NUMBER },
            availabilityMessage: { type: Type.STRING },
            validityDays: { type: Type.NUMBER }
          },
          required: ["flightOperation", "dataProcessing", "technicalReport", "total", "availabilityMessage", "validityDays"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating quote:", error);
    // Fallback estimate
    return {
      flightOperation: 1200,
      dataProcessing: 400,
      technicalReport: 200,
      total: 1800,
      availabilityMessage: "Disponibilidade imediata para sua região.",
      validityDays: 7
    };
  }
}
