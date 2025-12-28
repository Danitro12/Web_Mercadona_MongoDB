import mongoose from "mongoose";
import connectDB from "../model/db.js";
import Producto from "../model/Producto.js";

await connectDB();

try {
  console.log("🔹 Productos de menos de 1€:");
  const menosDeUno = await Producto.find({ precio_euros: { $lt: 1 } });
  menosDeUno.forEach(p => {
    console.log(`${p.texto_1} - ${p.precio_euros}€`);
  });

  console.log("\n🔹 Productos de menos de 1€ que no sean agua:");
  const menosDeUnoNoAgua = await Producto.find({
    precio_euros: { $lt: 1 },
    texto_1: { $not: /agua/i }  // filtra cualquier texto que contenga "agua" (case insensitive)
  });
  menosDeUnoNoAgua.forEach(p => {
    console.log(`${p.texto_1} - ${p.precio_euros}€`);
  });

  console.log("\n🔹 Aceites ordenados por precio:");
  const aceites = await Producto.find({
    categoria: /aceite/i
  }).sort({ precio_euros: 1 }); // ascendente
  aceites.forEach(p => {
    console.log(`${p.texto_1} - ${p.precio_euros}€`);
  });

  console.log("\n🔹 Productos en garrafa:");
  const garrafas = await Producto.find({
    texto_2: /garrafa/i
  });
  garrafas.forEach(p => {
    console.log(`${p.texto_1} - ${p.texto_2} - ${p.precio_euros}€`);
  });

} catch (err) {
  console.error("❌ Error en consultas:", err.message);
}

mongoose.connection.close();
