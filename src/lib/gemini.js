import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = new GoogleGenerativeAI(API_KEY);

export const getNutriRecommendation = async (userData) => {
  // Using Gemini 2.5 Flash - the current stable version in 2026
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = `
    You are "NutriGuide AI", a professional nutritionist. 
    Analyze the following user context and provide a highly specific food recommendation.
    
    USER CONTEXT:
    - Time of Day: ${userData.timeOfDay}
    - Hunger Level: ${userData.hungerLevel}/5
    - Mood: ${userData.mood}
    - Activity Level: ${userData.activityLevel}
    - Goal: ${userData.goal}
    - Budget: ${userData.budget}
    - Diet Preference: ${userData.dietPreference}

    RESPONSE FORMAT (JSON):
    {
      "mealName": "Name of the dish",
      "explanation": "Why this is perfect for their current mood, budget, and time of day (2-3 sentences)",
      "healthBenefit": "Primary health benefit related to their goal",
      "score": "A score from 1-100 on how well this fits their context"
    }

    Return ONLY the JSON. Be creative but scientifically grounded.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("AI did not return a valid JSON object.");
    }
    
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Gemini Error:", error);
    // Final fallback to 2.0-flash if 2.5 is unavailable
    if (error.message.includes('404')) {
        const fallbackModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await fallbackModel.generateContent(prompt);
        const text = result.response.text();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        return JSON.parse(jsonMatch[0]);
    }
    throw error;
  }
};

export const searchRecipes = async (query) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  const prompt = `
    Find or create 3 healthy recipes for: "${query}".
    Return as a JSON array of objects:
    [
      {
        "title": "Recipe Name",
        "time": "Prep time",
        "calories": "Estimated calories",
        "description": "Short 1-sentence description",
        "ingredients": ["item 1", "item 2"],
        "instructions": ["step 1", "step 2"],
        "imageUrl": "Use a relevant search term for a food image"
      }
    ]
    Return ONLY the JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Recipe Search Error:", error);
    return [];
  }
};

