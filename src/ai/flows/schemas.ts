import {z} from 'zod';

export const NewUserInputSchema = z.object({
  name: z.string().describe('The name of the new user.'),
  email: z.string().describe('The email of the new user.'),
});
export type NewUserInput = z.infer<typeof NewUserInputSchema>;
