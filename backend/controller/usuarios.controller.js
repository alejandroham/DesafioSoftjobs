//controller/usuarios.controller.js
import pool from "../database/connection.js"; 
import bcrypt from "bcryptjs";
import { crearToken } from "../services/jwt.service.js";

// Registrar usuario
export const registrarUsuario = async (req, res) => {
  try {
    const { email, password, rol, lenguage } = req.body;

    // Validación básica
    if (!email || !password || !rol || !lenguage) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    // Verificar si el usuario ya existe
    const { rows: existentes } = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );
    if (existentes.length > 0) {
      return res.status(409).json({ error: "Usuario ya registrado" });
    }

    // Encriptar contraseña
    const passwordEncriptada = await bcrypt.hash(password, 10);

    // Guardar usuario en la base de datos
    await pool.query(
      "INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4)",
      [email, passwordEncriptada, rol, lenguage]
    );

    res.status(201).json({ mensaje: "Usuario registrado correctamente" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar el usuario" });
  }
};

// Login y generación de JWT
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña son obligatorios" });
    }

    const { rows } = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const usuario = rows[0];
    const coincide = await bcrypt.compare(password, usuario.password);

    if (!coincide) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    // Generar token JWT
    const token = crearToken(email);

    // Devolver token y rol para frontend si lo necesita
    res.json({ token, rol: usuario.rol, mensaje: "Login exitoso" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error en el login" });
  }
};

export const obtenerUsuario = async (req, res) => {
  try {
    const email = req.email;

    const { rows } = await pool.query(
      "SELECT email, rol, lenguage FROM usuarios WHERE email = $1",
      [email]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    // *** El frontend espera un array con un usuario adentro ***
    const usuario = {
      email: rows[0].email,
      rol: rows[0].rol,
      lenguage: rows[0].lenguage, // ojo: corregido lenguage
    };

    res.json([usuario]);  //  ENVIAR ARRAY

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
};
