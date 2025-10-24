import express from "express";
import { Carta } from "../models/Carta.js";
import { Tipo } from "../models/Tipo.js";
import { Ciudad } from "../models/Ciudad.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { nombre, tipoId, nivelPoder, ciudadId, imagen } = req.body;
    const nueva = await Carta.create({ nombre, tipoId, nivelPoder, ciudadId, imagen });
    res.json(nueva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear carta", error });
  }
});


router.get("/", async (req, res) => {
  try {
    const cartas = await Carta.findAll({
      include: [
        { model: Tipo, attributes: ["nombre"] },
        { model: Ciudad, attributes: ["nombre"] }
      ]
    });
    res.json(cartas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener cartas", error });
  }
});

export default router;
