import { Request, Response } from "express";
import { classSchema, IClasse } from "../Zod/z_classe";
import db from "../database/database";

// Créer une classe/ fonction qui reçoit (req) et renvoie une reponse (res)
export const createClasse = (req: Request, res: Response) => {
  const result = classSchema.safeParse(req.body);

  // gestion d'erreur en cas de non conformités avec le schema de la validation (En cas d'erreur de validation)  
  if (!result.success) {
    return res.status(400).json(result.error);
  }

  // Attention : utilise le nom qui vient de ton schéma Zod (probablement libelle)
  const {libelle}: IClasse = result.data;

  // Correction du SQL : le nom de la colonne en base est 'libelle'
const sql = `INSERT INTO classe(libelle) VALUES(?)`;
  db.run(sql, [libelle], function (err) {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    // this.lastID fonctionnera ici car on utilise "function (err) {}"
    res.json({
      message: "Classe créée",
      id: this.lastID, // L'ID auto-incrémenté sera enfin affiché !
      libelle
    });
  });
};

// Modifier une classe
export const updateClasse  = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  const result = classSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json(result.error);
  }

  const { libelle }: IClasse = result.data;

  // Correction : On utilise 'id' (défini dans database.ts) et 'libelleClasse'
const sql = `UPDATE classe SET libelle=? WHERE id=?`;
  db.run(sql, [libelle, id], function (err) {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Classe modifiée", id });
  });
};

// Supprimer une classe
export const deleteClasse = (req: Request, res: Response) => {
  const id = Number(req.params.id);

  // Correction : On utilise 'id'
  const sql = `DELETE FROM classe WHERE id=?`;

  db.run(sql, [id], function (err) {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Classe supprimée", id });
  });
};

// Recuperer toutes les classes
export const getClasses = (req: Request, res: Response) => {

  const sql = `SELECT * FROM classe`;

  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.json({
      message: "Liste des classes",
      data: rows
    });
  });
};