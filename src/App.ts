import express from "express";
import cors from "cors";

// Import des routes
import classeRoutes from "../src/routes/classeRoutes";
import eleveRoutes from "../src/routes/eleveRoutes";


const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", classeRoutes);
app.use("/api", eleveRoutes);

// Port
const PORT = 3000;

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur lancé sur port ${PORT}`);
});