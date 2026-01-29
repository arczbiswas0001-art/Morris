'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessage } from './chat-message';
import { ChatForm } from './chat-form';

interface ChatLayoutProps {
  initialMessages: Message[];
}

export function ChatLayout({ initialMessages }: ChatLayoutProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isPending, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (values: { message: string }) => {
    const newUserMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: values.message,
    };

    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);

    startTransition(async () => {
      const aiResponseContent = await getAiResponse(updatedMessages);
      const newAiMessage: Message = {
        id: crypto.randomUUID(),
        role: 'ai',
        content: aiResponseContent,
      };
      setMessages((prevMessages) => [...prevMessages, newAiMessage]);
    });
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-background text-foreground">
      <ScrollArea className="flex-1">
        <div className="p-4 md:p-6 space-y-6">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      <div className="bg-background">
        <ChatForm onSubmit={handleSendMessage} isPending={isPending} />
      </div>
    </div>
  );
}
