const BASE_URL = "http://localhost:3000/usuarios";

const usuario = {
  email: "prueba@softjobs.com",
  password: "123456",
  rol: "junior",
  lenguage: "es"
};

async function registrarUsuario() {
  try {
    const res = await fetch(`${BASE_URL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario)
    });
    const data = await res.json();
    console.log("Registro:", data);
  } catch (err) {
    console.error("Error en registro:", err);
  }
}

async function loginUsuario() {
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: usuario.email, password: usuario.password })
    });
    const data = await res.json();
    console.log("Login:", data);
    return data.token;
  } catch (err) {
    console.error("Error en login:", err);
  }
}

async function obtenerUsuario(token) {
  try {
    const res = await fetch(`${BASE_URL}`, {
      method: "GET",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await res.json();
    console.log("Usuario obtenido:", data);
  } catch (err) {
    console.error("Error al obtener usuario:", err);
  }
}

async function main() {
  await registrarUsuario();
  const token = await loginUsuario();
  if (token) {
    await obtenerUsuario(token);
  }
}

main();
