import sqlite3 from "sqlite3"; // module permettant de communiquer avec la base de donnés Sqlite
import path from "path";// module permettant de retrouver le chemin de la base de donnée creer depuis Sqlite Studio


// creation du chemin vers la base de données
const dbPath = path.resolve(__dirname, "../../DbSqlLite/school.db");

// creation de la base de donnée
const db = new sqlite3.Database(dbPath, (err) => {
 if (err) {
  console.error("Erreur connexion DB :", err.message);
 } else {
  console.log("Connexion SQLite réussie");
 }
});

export default db;