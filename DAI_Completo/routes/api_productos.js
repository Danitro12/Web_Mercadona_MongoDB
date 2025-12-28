// ./routes/api_productos.js
import express from "express";
import Producto from "../model/Producto.js";

const router = express.Router();

/* =====================
   GET /api/productos
   Todos los productos
===================== */
router.get("/", async (req, res) => {
  try {
    const productos = await Producto.find({});
    res.json(productos);
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo productos" });
  }
});

/* =====================
   GET /api/productos/:id
   Producto por ID
===================== */
router.get("/:id", async (req, res) => {
  try {
    const prod = await Producto.findById(req.params.id);
    if (!prod) return res.status(404).json({ error: "No encontrado" });
    res.json(prod);
  } catch (err) {
    res.status(400).json({ error: "ID inválido" });
  }
});

/* =====================
   POST /api/productos
   Crear producto
===================== */
router.post("/", async (req, res) => {
  try {
    const nuevo = new Producto(req.body);
    const guardado = await nuevo.save();
    res.status(201).json(guardado);
  } catch (err) {
    res.status(400).json({ error: "Datos inválidos", detalles: err });
  }
});

/* =====================
   DELETE /api/productos/:id
   Eliminar producto
===================== */
router.delete("/:id", async (req, res) => {
  try {
    const borrado = await Producto.findByIdAndDelete(req.params.id);
    if (!borrado) return res.status(404).json({ error: "No encontrado" });

    res.json({ mensaje: "Producto eliminado" });
  } catch (err) {
    res.status(400).json({ error: "ID inválido" });
  }
});

/* =====================
   PUT /api/productos/:id
   Actualizar precio
===================== */
router.put("/:id", async (req, res) => {
  try {
    if (!("precio_euros" in req.body))
      return res.status(400).json({ error: "Falta el campo 'precio'" });

    const actualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      { precio_euros: req.body.precio_euros,
        texto_precio: `${req.body.precio_euros} € /ud.`
       },
      { new: true }
    );

    if (!actualizado)
      return res.status(404).json({ error: "No encontrado" });

    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ error: "ID inválido o datos incorrectos" });
  }
});


export default router;
