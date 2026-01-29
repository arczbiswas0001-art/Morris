'use server';

import type { Message } from '@/lib/types';
import { generateResponse } from '@/ai/flows/generate-response';

export async function getAiResponse(history: Message[]): Promise<string> {
  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
    return "I'm not fully configured yet. Please set your Gemini API key in a `.env.local` file to enable my full capabilities.";
  }

  try {
    // The AI doesn't need the message IDs, so we'll map them out.
    const historyForAi = history.map(({ id, ...rest }) => rest);
    const { message } = await generateResponse({ history: historyForAi });
    return message;
  } catch (e: any) {
    console.error(e);
    // Provide a more user-friendly error message
    return `I'm sorry, I encountered an error while trying to respond. Please check the server logs for details.`;
  }
}
