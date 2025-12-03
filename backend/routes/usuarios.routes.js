import express from "express";
import {
  registrarUsuario,
  login,
  obtenerUsuario
} from "../controller/usuarios.controller.js";
import { verificarCredenciales } from "../middleware/verificarCredenciales.js";
import { validarToken } from "../middleware/validarToken.js";

const router = express.Router();

// Registrar usuario → POST /usuarios
router.post("/usuarios", verificarCredenciales, registrarUsuario);

// Login → POST /login
router.post("/login", verificarCredenciales, login);

// Obtener usuario → GET /usuarios  (requiere token)
router.get("/usuarios", validarToken, obtenerUsuario);

export default router;
