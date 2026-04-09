import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function generateProductDescription(productName: string, category: string, metal: string) {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your environment variables.");
  }

  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Generate a luxurious and compelling product description for a high-end jewellery piece.
    Product Name: ${productName}
    Category: ${category}
    Metal: ${metal}
    
    The description should be elegant, professional, and highlight the craftsmanship. Keep it under 100 words.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Error generating description:", error);
    throw new Error("Failed to generate AI description. Please try again.");
  }
}
