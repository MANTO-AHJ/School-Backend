import { Request, Response, NextFunction } from "express";
import { ZodTypeAny, ZodError } from "zod";

/**
 * Middleware de validation pour Express
 * @param schema - Schéma Zod utilisé pour valider req.body
 */
export const validate = (schema: ZodTypeAny) => {
  // middleware Express 
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Valide le body de la requête avec Zod
      schema.parse(req.body);
      // Si tout est OK, passe au middleware suivant ou à la route
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Si la validation échoue, renvoie les détails
        return res.status(400).json({
          message: "Données invalides",
          errors: error.issues
        });
      }
      // Cas générique d’erreur
      return res.status(500).json({ message: "Erreur serveur" });
    }
  };
};