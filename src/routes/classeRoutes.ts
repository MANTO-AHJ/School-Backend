import { Router } from "express";
import { classSchema } from "../Zod/z_classe";
import { createClasse, deleteClasse, getClasses, updateClasse } from "../controllers/classeC";
import { validate } from "../middleware/validate";

const router = Router();

router.post("/classe", validate(classSchema), createClasse);
router.put("/classe/:id", validate(classSchema), updateClasse);
router.delete("/classe/:id", deleteClasse);
router.get("/classe",getClasses);


export default router;