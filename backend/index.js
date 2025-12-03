import "dotenv/config";
import express from "express";
import cors from "cors";
import routerUsuarios from "./routes/usuarios.routes.js";
import { validarToken } from "./middleware/validarToken.js";
import { reporte } from "./middleware/reporte.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(reporte);

// Usar rutas
app.use("/", routerUsuarios);

// Ruta protegida extra (opcional)
app.get("/perfil", validarToken, (req, res) => {
  res.json({
    email: req.email,
    mensaje: "Acceso permitido a ruta protegida"
  });
});

app.listen(3000, () =>
  console.log("Servidor encendido: http://localhost:3000")
);
