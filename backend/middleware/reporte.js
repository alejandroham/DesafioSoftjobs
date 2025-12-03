//middleware/reporte.js
export const reporte = (req, res, next) => {
  console.log(`👉 Consulta: ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};
