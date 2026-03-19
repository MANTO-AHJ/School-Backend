import { z } from "zod";

export const classSchema = z.object({
  id: z.number().optional(),     
  libelle: z.string().min(2),    
});

export type IClasse = z.infer<typeof classSchema>;