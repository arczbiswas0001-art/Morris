'use client';

import { useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { SendHorizontal } from 'lucide-react';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type FormSchema = z.infer<typeof formSchema>;

interface ChatFormProps {
  onSubmit: (values: FormSchema) => Promise<void>;
  isPending: boolean;
}

export function ChatForm({ onSubmit, isPending }: ChatFormProps) {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messageValue = form.watch('message');

  const handleSubmit = async (values: FormSchema) => {
    form.reset();
    await onSubmit(values);
  };
  
  useEffect(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [messageValue]);

  useEffect(() => {
    if (!isPending) {
        textareaRef.current?.focus();
    }
  }, [isPending]);


  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (form.formState.isValid && !isPending) {
        form.handleSubmit(handleSubmit)();
      }
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex items-start gap-4 p-4 border-t border-border/60"
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Textarea
                  {...field}
                  ref={textareaRef}
                  placeholder="Type your message here..."
                  className="max-h-48 min-h-[40px] resize-none overflow-y-auto"
                  rows={1}
                  onKeyDown={handleKeyDown}
                  disabled={isPending}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          size="icon"
          className="h-10 w-10"
          disabled={isPending || !form.formState.isValid}
          aria-label="Send message"
        >
          <SendHorizontal className="h-5 w-5" />
        </Button>
      </form>
    </Form>
  );
}
