import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";

export const Tipo = sequelize.define("Tipo", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
});
