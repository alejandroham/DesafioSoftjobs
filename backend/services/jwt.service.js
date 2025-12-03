//services/jwt.service.js

import jwt from "jsonwebtoken";

// Usamos variable de entorno para la clave secreta
const SECRET_KEY = process.env.JWT_SECRET || "clave_por_defecto";

export const crearToken = (email) => {
  return jwt.sign(
    { email },            // payload
    SECRET_KEY,           // clave secreta
    { expiresIn: "1h" }   // tiempo de expiración
  );
};
