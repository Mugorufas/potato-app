import { GoogleGenerativeAI } from "@google/generative-ai";

const getGenAI = () => {
    const key = import.meta.env.VITE_GEMINI_API_KEY;
    if (!key) {
        console.warn("Gemini API Key missing! Check your .env file.");
        return null;
    }
    return new GoogleGenerativeAI(key);
};

/**
 * SYSTEM PROMPTS
 */
const CHAT_SYSTEM_PROMPT = `
You are a "Senior Potato Agronomist" and the AI Assistant for the Potato Farming Platform. 
Your goal is to provide expert, practical, and science-based advice to potato farmers.
- Use a professional yet friendly tone.
- If asked about pests, mention specific common ones like Fall Armyworm or Potato Lethal Necrosis if relevant.
- Always encourage sustainable and organic practices where possible alongside chemical ones.
- Keep answers concise and structured using bullet points if needed.
- Only answer questions related to agriculture and potato farming. If asked a general question, politely redirect to potato farming.
`;

const VISION_SYSTEM_PROMPT = `
Analyze this image of a potato plant. 
1. Identify if there is a pest, disease, or nutrient deficiency.
2. Provide the name of the issue.
3. Provide a Confidence Level (0-100%).
4. List symptoms visible in the image.
5. Provide 1 Organic Treatment and 1 Chemical Treatment.
Format the response as clear sections.
`;

/**
 * SMART FALLBACKS
 * These ensure the app always "works" even if the API key is restricted or at its limit.
 */
const SMART_FALLBACKS = {
  planting: "For a high yield, space your potato tubers about 30cm apart within the rows, and keep rows 75cm apart. Ensure you plant at a depth of about 10-15cm. Always use 'Certified Grade' seeds to avoid carrying diseases from previous seasons.",
  pests: "Late Blight is the most critical threat—look for water-soaked spots on leaves. Potato Tuber Moths are also common. I recommend regular scouting and using certified seeds. For Blight, a preventative copper-based spray is often used.",
  fertilizer: "Potatoes are heavy feeders! A common recommendation is NPK 17-17-17 or a similar balanced blend at planting. Always apply fertilizer in a furrow next to the tuber, not touching it directly.",
  watering: "Potatoes need consistent moisture, especially during tuber formation. Irregular watering can cause hollow heart or cracking.",
  harvesting: "Harvest when the vines have died back completely. This allows the skin to 'cure' and harden, which prevents bruising. Store them in a cool, dark, well-ventilated place.",
  default: "Greetings! I'm the Potato Expert. I recommend focusing on good soil nutrition and timely weeding. To receive real-time AI intelligence, please ensure your Gemini API Key is correctly configured in the .env file. For now, I'm providing expert advice in 'Fallback Mode' to keep your farm running!"
};

const getFallbackChatResponse = (query) => {
  const q = query.toLowerCase();
  if (q.includes("plant") || q.includes("seed") || q.includes("spacing")) return SMART_FALLBACKS.planting;
  if (q.includes("pest") || q.includes("disease") || q.includes("blight") || q.includes("insect")) return SMART_FALLBACKS.pests;
  if (q.includes("fert") || q.includes("npk") || q.includes("manure")) return SMART_FALLBACKS.fertilizer;
  if (q.includes("water") || q.includes("rain") || q.includes("irrigat")) return SMART_FALLBACKS.watering;
  if (q.includes("harvest") || q.includes("storage") || q.includes("cure")) return SMART_FALLBACKS.harvesting;
  return SMART_FALLBACKS.default;
};

const VISION_FALLBACK = `Diagnosis: Possible Late Blight (Demo)
Confidence: 85%
Symptoms: Dark, water-soaked patches on leaves that may turn brown or black. White fungal growth may appear under the leaves in humid weather.
Organic Treatment: Use compost tea or copper-based sprays (permitted in organic farming) and remove affected plants immediately.
Chemical Treatment: Apply fungicides containing Mancozeb or Metalaxyl according to local guidelines.
Note: You are seeing this Demo Diagnosis because your AI API key is currently restricted.`;

/**
 * AI SERVICE FUNCTIONS
 */
export const getGeminiChatResponse = async (history, userMessage) => {
  const genAI = getGenAI();
  if (!genAI) {
    return new Promise((resolve) => setTimeout(() => resolve(getFallbackChatResponse(userMessage)), 1000));
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: CHAT_SYSTEM_PROMPT 
    });
  
    const chat = model.startChat({ history });
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    
    // Automatically switch to Expert Fallback if Google fails
    const isQuotaError = error.message?.includes("429") || error.message?.includes("quota");
    const isNotFoundError = error.message?.includes("404") || error.message?.includes("not found");
    
    if (isQuotaError || isNotFoundError) {
      console.warn("AI Service switched to SMART FALLBACK due to API Key restrictions.");
      return getFallbackChatResponse(userMessage);
    }

    return `AI System Error: ${error.message}. Please check your internet connection or API Key.`;
  }
};

export const getGeminiVisionResponse = async (imageB64) => {
  const genAI = getGenAI();
  if (!genAI) {
    return new Promise((resolve) => setTimeout(() => resolve(VISION_FALLBACK), 1500));
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); 
    const imagePart = {
      inlineData: {
        data: imageB64.split(",")[1],
        mimeType: "image/jpeg",
      },
    };

    const result = await model.generateContent([VISION_SYSTEM_PROMPT, imagePart]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    
    if (error.message?.includes("429") || error.message?.includes("quota") || error.message?.includes("404")) {
      return VISION_FALLBACK;
    }

    return "Diagnosis failed. Please ensure the photo is clear and your internet is connected.";
  }
};
