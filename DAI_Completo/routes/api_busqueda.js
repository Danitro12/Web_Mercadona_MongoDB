// ./routes/api_busqueda.js
import express from "express";
import Producto from "../model/Producto.js";
const router = express.Router();

router.get("/:texto", async (req, res) => {
  const texto = (req.params.texto || "").trim();
  if (texto.length < 3) return res.json([]);

  const regex = new RegExp(texto, "i");
  try {
    const resultados = await Producto.find({ $or: [{ texto_1: regex }] }).limit(20);
    res.json(resultados);
  } catch (err) {
    res.status(500).json({ error: "Error en búsqueda" });
  }
});

export default router;
