// middleware/validarToken.js
import jwt from "jsonwebtoken";

// Asegúrate de que esta clave sea EXACTAMENTE la misma que usas para firmar el token en jwt.service.js
const SECRET_KEY = process.env.JWT_SECRET || "clave_por_defecto";

export const validarToken = (req, res, next) => {
  // Obtenemos el valor completo de la cabecera Authorization
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token no enviado" });
  }

  // Dividimos el string: "Bearer <token>" -> ['Bearer', '<token>']
  const parts = authHeader.split(" ");
  
  // AHORA SÍ, LA LÓGICA DE VALIDACIÓN CORRECTA:
  // 1. Verificamos que haya exactamente 2 partes.
  // 2. Verificamos que la primera parte sea exactamente "Bearer".
  if (parts.length !== 2 || parts[0] !== "Bearer") { 
    return res.status(401).json({ error: "Formato de token de cabecera inválido" });
  }

  // Obtenemos solo la segunda parte, que es el token JWT puro
  const token = parts[1]; // <-- CORRECCIÓN CLAVE AQUÍ

  try {
    // Verificamos el token con la clave secreta
    const decoded = jwt.verify(token, SECRET_KEY);
    
    // Guardamos la información del payload (ej. el email) en el objeto de solicitud (req)
    req.email = decoded.email;  
    
    // Continuamos al siguiente middleware o a la función del controlador (obtenerUsuario)
    next();                      
    
  } catch (err) {
    console.error("Error detallado de JWT:", err.message);
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expirado" });
    }
    // Para cualquier otro error (firma inválida, token corrupto, etc.)
    res.status(401).json({ error: "Token inválido" });
  }
};
