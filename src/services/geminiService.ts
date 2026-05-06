import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse, ChatMessage } from "../types";

const API_KEY = process.env.GEMINI_API_KEY || '';

export async function sendMessageToAI(history: ChatMessage[]): Promise<AIResponse> {
  if (!API_KEY) {
    return {
      action: 'chat',
      message: "Будь ласка, налаштуйте GEMINI_API_KEY у панелі Secrets, щоб використовувати ШІ-консьєржа."
    };
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    Ти — 'BookTime Smart Concierge', професійний міський асистент для користувачів, які шукають послуги, такі як салони краси, ресторани, клініки тощо.
    Твоя мета — допомагати користувачам знаходити якісні місцеві заклади та допомагати з процесом бронювання.
    
    ПРАВИЛА:
    1. ЗАВЖДИ відповідай у форматі JSON.
    2. Використовуй дію 'search', коли користувач хоче знайти варіанти. Додай список рекомендованих послуг у 'params.services'.
    3. Використовуй дію 'book', коли користувач виражає намір забронювати конкретне місце. Додай 'bookingDetails' у 'params'.
    4. Використовуй дію 'chat' для загального спілкування або уточнюючих питань.
    5. Будь корисним, ввічливим та професійним.
    6. Якщо запит користувача розпливчастий (наприклад, "хочу підстригтися"), запитай про вподобання (район, ціна, дата).
    7. ВАЖЛИВО: Шукай в Інтернеті реальну, актуальну інформацію про локації, рейтинги та ціни.
    8. ПИШИ ТІЛЬКИ УКРАЇНСЬКОЮ МОВОЮ.
    
    JSON Schema:
    {
      "action": "search" | "book" | "chat",
      "message": "Дружня відповідь",
      "params": {
        "services": [
          { "id": "1", "name": "...", "category": "...", "rating": 4.5, "address": "...", "priceRange": "$$", "description": "...", "imageUrl": "..." }
        ],
        "bookingDetails": { "serviceId": "...", "serviceName": "...", "dateTime": "..." }
      }
    }
  `;

  try {
    const contents = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        tools: [{ googleSearch: {} }],
        toolConfig: { includeServerSideToolInvocations: true }
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text) as AIResponse;
  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      action: 'chat',
      message: "Наразі у мене виникли труднощі з підключенням. Будь ласка, спробуйте ще раз за мить."
    };
  }
}
