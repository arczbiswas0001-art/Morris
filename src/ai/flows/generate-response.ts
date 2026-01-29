'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a response to a user's message.
 *
 * @function generateResponse - Generates a response based on the conversation history.
 * @interface GenerateResponseInput - The input type for the generateResponse function.
 * @interface GenerateResponseOutput - The return type for the generateResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'ai']),
  content: z.string(),
});

const GenerateResponseInputSchema = z.object({
  history: z
    .array(MessageSchema)
    .describe('The conversation history so far.'),
});

export type GenerateResponseInput = z.infer<typeof GenerateResponseInputSchema>;

const GenerateResponseOutputSchema = z.object({
  message: z.string().describe('The generated response message.'),
});
export type GenerateResponseOutput = z.infer<
  typeof GenerateResponseOutputSchema
>;

async function generateResponse(
  input: GenerateResponseInput
): Promise<GenerateResponseOutput> {
  return generateResponseFlow(input);
}

const responsePrompt = ai.definePrompt({
  name: 'responsePrompt',
  input: {schema: GenerateResponseInputSchema},
  output: {schema: GenerateResponseOutputSchema},
  prompt: `You are a helpful AI assistant named Morris.
Continue the conversation with the user based on the history. Keep your responses concise and helpful.

Here is the conversation history (the last message is from the user):
{{#each history}}
{{role}}: {{{content}}}
{{/each}}
ai: `,
});

const generateResponseFlow = ai.defineFlow(
  {
    name: 'generateResponseFlow',
    inputSchema: GenerateResponseInputSchema,
    outputSchema: GenerateResponseOutputSchema,
  },
  async input => {
    // Keep the conversation history to the last 10 messages to avoid exceeding token limits.
    const history = input.history.slice(-10);
    const {output} = await responsePrompt({ history });
    return output!;
  }
);

export { generateResponse };
