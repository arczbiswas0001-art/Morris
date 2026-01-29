'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating an initial message to start a conversation with the user.
 *
 * The flow uses a prompt to generate a message that demonstrates the application's capabilities and encourages user interaction.
 *
 * @interface GenerateInitialMessageOutput - The output type for the generateInitialMessage function, containing the generated message.
 * @function generateInitialMessage - The function to call to generate an initial message.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialMessageOutputSchema = z.object({
  message: z.string().describe('The generated initial message.'),
});
export type GenerateInitialMessageOutput = z.infer<typeof GenerateInitialMessageOutputSchema>;

async function generateInitialMessage(): Promise<GenerateInitialMessageOutput> {
  return generateInitialMessageFlow();
}

const initialMessagePrompt = ai.definePrompt({
  name: 'initialMessagePrompt',
  output: {schema: GenerateInitialMessageOutputSchema},
  prompt: `You are a helpful AI assistant designed to engage users in conversation.
  Generate a single message to welcome a new user and encourage them to start a conversation. The message should demonstrate the application's capabilities.  Be concise and friendly.`,
});

const generateInitialMessageFlow = ai.defineFlow(
  {
    name: 'generateInitialMessageFlow',
    outputSchema: GenerateInitialMessageOutputSchema,
  },
  async () => {
    const {output} = await initialMessagePrompt();
    return output!;
  }
);

export {generateInitialMessage};
