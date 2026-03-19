import { Request, Response } from "express";
import { IEleve, studentSchema } from "../Zod/z_eleve";
import db from "../database/database";

/* ---------------- CREER ELEVE ---------------- */
export const createStudent = (req: Request, res: Response) => {
console.log("🚀 ~ createStudent ~ req:", req)

  const result = studentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json(result.error);
  }

  const { nom, prenom, age, genre, id_1 }: IEleve = result.data;

  const sql = `
    INSERT INTO eleve (nom, prenom, age, genre, id_1)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [nom, prenom, age, genre, id_1], function (err) {

    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.status(201).json({
      message: "Élève créé",
      id: this.lastID
    });

  });
};


/* ---------------- SUPPRIMER ELEVE ---------------- */
export const deleteStudent = (req: Request, res: Response) => {

  const id = Number(req.params.id);

  const sql = `DELETE FROM eleve WHERE id=?`;

  db.run(sql, [id], function (err) {

    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Élève non trouvé" });
    }

    res.json({ message: "Élève supprimé" });

  });
};


/* ---------------- MODIFIER ELEVE ---------------- */
export const updateStudent = (req: Request, res: Response) => {

  const id = Number(req.params.id);

  const result = studentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json(result.error);
  }

  const { nom, prenom, age, genre, id_1 }: IEleve = result.data;

  const sql = `
    UPDATE eleve
    SET nom=?, prenom=?, age=?, genre=?, id_1=?
    WHERE id=?
  `;

  db.run(sql, [nom, prenom, age, genre, id_1, id], function (err) {

    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ message: "Élève non trouvé" });
    }

    res.json({ message: "Élève modifié" });

  });

};


// recuperer un eleve

export const getEleve = (req:Request,res:Response)=>{
const sql = `SELECT * FROM eleve`;
db.all(sql,[],(err,rows)=>{
  if (err) {
    return res.status(500).json({message : err.message});
  }
  res.json({
    message: "Liste des eleves",
    data: rows
  });
});

};