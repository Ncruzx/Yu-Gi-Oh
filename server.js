import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./models/index.js";
import cartasRoutes from "./routes/cartas.routes.js";
import { Tipo } from "./models/Tipo.js";
import { Ciudad } from "./models/Ciudad.js";
import { Carta } from "./models/Carta.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/cartas", cartasRoutes);

const PORT = process.env.PORT || 4000;

sequelize.sync({ force: true }).then(async () => {
  console.log("Base de datos sincronizada");

  
  const tipos = await Tipo.bulkCreate([
    { nombre: "Fuego" },
    { nombre: "Oscuridad" },
    { nombre: "Luz" }
  ]);

  const ciudades = await Ciudad.bulkCreate([
    { nombre: "Domino City" },
    { nombre: "Noxus" },
    { nombre: "Valle del Dragón" }
  ]);

  await Carta.bulkCreate([
    {
      nombre: "Dragón Alado de Ra",
      tipoId: tipos[0].id,
      nivelPoder: 95,
      ciudadId: ciudades[1].id,
      imagen: "https://static.wikia.nocookie.net/yugioh/images/9/9c/TheWingedDragonofRa-TF04-JP-VG.jpg"
    },
    {
      nombre: "Mago Oscuro",
      tipoId: tipos[1].id,
      nivelPoder: 88,
      ciudadId: ciudades[0].id,
      imagen: "https://static.wikia.nocookie.net/yugioh/images/a/a3/DarkMagician-TF04-JP-VG.jpg"
    },
    {
      nombre: "Dragón Blanco de Ojos Azules",
      tipoId: tipos[2].id,
      nivelPoder: 92,
      ciudadId: ciudades[2].id,
      imagen: "https://static.wikia.nocookie.net/yugioh/images/7/7d/BlueEyesWhiteDragon-TF04-JP-VG.jpg"
    }
  ]);

  console.log("Datos iniciales insertados");

  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
});
