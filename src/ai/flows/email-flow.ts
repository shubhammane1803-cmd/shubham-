'use server';
/**
 * @fileOverview A flow for sending email notifications.
 *
 * - notifyNewUser - A function that sends an email notification for a new user.
 * - NewUserInput - The input type for the notifyNewUser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

export const NewUserInputSchema = z.object({
  name: z.string().describe('The name of the new user.'),
  email: z.string().describe('The email of the new user.'),
});
export type NewUserInput = z.infer<typeof NewUserInputSchema>;

const emailPrompt = ai.definePrompt({
    name: 'newUserEmailPrompt',
    input: { schema: NewUserInputSchema },
    prompt: `A new user signed up:

Name: {{name}}
Email: {{email}}

Send a notification to shubhammane1803@gmail.com.
`
});


const notifyNewUserFlow = ai.defineFlow(
  {
    name: 'notifyNewUserFlow',
    inputSchema: NewUserInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    console.log(`New user notification for ${input.name} (${input.email}) needs to be sent.`);
    
    // Placeholder for actual email sending logic.
    // In a real application, you would integrate an email service here.
    const llmResponse = await emailPrompt(input);
    const emailContent = llmResponse.output;


    console.log("Email content that would be sent (simulation):");
    console.log(emailContent);
    console.log("Email notification flow completed (simulation).");
  }
);

export async function notifyNewUser(input: NewUserInput): Promise<void> {
  await notifyNewUserFlow(input);
}
