import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";
import { Tipo } from "./Tipo.js";
import { Ciudad } from "./Ciudad.js";

export const Carta = sequelize.define("Carta", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nivelPoder: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  imagen: {
    type: DataTypes.STRING,
    allowNull: false
  }
});


Carta.belongsTo(Tipo, { foreignKey: "tipoId" });
Carta.belongsTo(Ciudad, { foreignKey: "ciudadId" });
