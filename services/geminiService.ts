import { GoogleGenAI } from "@google/genai";

// Read Gemini API key from Vite env
const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

export const generateDescription = async (
  businessName: string,
  category: string
): Promise<string> => {

  // Fallback if API key is missing
  if (!apiKey) {
    return `Welcome to ${businessName}. We provide reliable and professional ${category} services tailored to your local needs.`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const result = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: `Write a professional, inviting, and short (max 50 words) business description for a ${category} business named "${businessName}". The tone should be trustworthy and local-friendly.`
    });

    // Safe text extraction
    const text =
      typeof result?.text === "string" && result.text.trim().length > 0
        ? result.text.trim()
        : `Welcome to ${businessName}. We are a trusted ${category} service provider.`;

    return text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Welcome to ${businessName}. We are a reliable and customer-focused ${category} service provider.`;
  }
};
