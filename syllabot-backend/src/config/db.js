import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,       
  process.env.DB_USER,       
  process.env.DB_PASS,      
  {
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    logging: false,           // set to console.log to see SQL queries
    define: {
      freezeTableName: true,  // prevent Sequelize from pluralizing table names
      timestamps: true,       // automatically add createdAt/updatedAt
      createdAt: "created_at",
      updatedAt: "updated_at"
    }
  }
);

try {
  await sequelize.authenticate();
  console.log("Database connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

export default sequelize;
