import { Router } from "express";
import { validate } from "../middleware/validate";
import { studentSchema } from "../Zod/z_eleve";
import { createStudent, deleteStudent, getEleve, updateStudent } from "../controllers/eleveC";


const router = Router();


router.post("/eleve", validate(studentSchema), createStudent);
router.put("/eleve/:id", validate(studentSchema), updateStudent);
router.delete("/eleve/:id", deleteStudent);
router.get("/eleve",getEleve)

export default router;