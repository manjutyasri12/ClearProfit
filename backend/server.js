
require("dotenv").config();

const app = require("./app");
const pool = require("./config/db");

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    const result = await pool.query(
      "SELECT current_database(), current_user"
    );

    console.log("PostgreSQL connected successfully!");
    console.log("Database:", result.rows[0].current_database);
    console.log("Database user:", result.rows[0].current_user);

    app.listen(PORT, () => {
      console.log(`clearProfit server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database connection failed:", error.message);
    await pool.end();
    process.exit(1);
  }
}

startServer();
