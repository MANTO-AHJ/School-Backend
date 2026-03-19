import z from "zod";

export const studentSchema = z.object({
 nom: z.string(),
 prenom: z.string(),
 age: z.number(),
 genre: z.string().max(1),
 id_1: z.number()
});

export type IEleve = z.infer<typeof studentSchema>;