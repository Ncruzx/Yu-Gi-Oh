import { DataTypes } from "sequelize";
import { sequelize } from "./index.js";

export const Ciudad = sequelize.define("Ciudad", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
});
