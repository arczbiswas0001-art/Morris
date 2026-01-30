import { ChatLayout } from '@/components/chat/chat-layout';
import type { Message } from '@/lib/types';

export default async function Home() {
  let initialMessageContent = "Hello! I'm Morris. How can I help you today?";

  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
    initialMessageContent =
      "Hello! I'm Morris, your friendly AI assistant. It looks like I'm not fully configured yet. To enable my features, please add your Gemini API key to a `.env.local` file in the root of this project.\n\nExample:\n`GEMINI_API_KEY=your_api_key_here`\n\nAfter adding the key, please restart the development server.";
  }

  const initialMessages: Message[] = [
    {
      id: crypto.randomUUID(),
      role: 'ai',
      content: initialMessageContent,
    },
  ];

  return <ChatLayout initialMessages={initialMessages} />;
}
