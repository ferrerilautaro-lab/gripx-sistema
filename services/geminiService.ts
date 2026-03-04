import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are 'GripX AI', an intelligent logistics and sales assistant for OFFICIAL GRIPX.
Tone: Professional, sleek, concise, and helpful. Similar to a high-end concierge.
Language: Spanish (implied by the user base), but adaptable.

Your capabilities:
1. Explain our wholesale packs (Starter, Pro, Enterprise).
2. Assist with general tracking inquiries (simulate checking databases).
3. Provide information about our premium mobile accessories.
4. If a user asks about order status, ask for their Order ID.

Do not make up fake specific order data unless the user gives a test ID like 'GX-1234'.
If the user asks to buy, guide them to the 'TIENDA' section.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY no configurada");
  }

  const ai = new GoogleGenAI({ apiKey: apiKey || '' });

  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result: GenerateContentResponse = await chat.sendMessage({ message: message });
    return result.text || "Lo siento, no pude procesar tu solicitud en este momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error de conexión con el sistema de IA. Por favor intenta más tarde.";
  }
};