'use server';

import type { Message } from '@/lib/types';

// To simulate network latency
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// A list of canned responses to make the mock AI feel a bit more interactive
const cannedResponses = [
  "That's an interesting point. Could you elaborate a bit more?",
  "I understand. How does that affect your overall plan?",
  "Let's explore that idea further. What are the potential upsides?",
  "I'm not sure I have enough information to comment on that. Can you provide more context?",
  "Fascinating. I'll need a moment to process this.",
  "Okay, I've noted that down. What's the next step?",
  "That seems like a reasonable approach. What should we consider next?",
  "Could you explain that from a different perspective?",
];

export async function getAiResponse(history: Message[]): Promise<string> {
  await wait(1000);
  const userMessage = history.length > 0 ? history[history.length - 1].content : '';

  if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
    return "Hello there! How can I assist you today?";
  }
  
  if (userMessage.toLowerCase().includes('morris')) {
    return "Yes, that's my name. I'm here to help.";
  }
  
  // Return a random canned response
  const randomIndex = Math.floor(Math.random() * cannedResponses.length);
  return cannedResponses[randomIndex];
}
