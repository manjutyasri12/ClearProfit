
const pool = require("../config/db");

const getHealth = async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "clearProfit backend is healthy!",
      database: "Connected",
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error("Database health check:", error.message);

    res.status(503).json({
      success: false,
      message: "Database connection failed",
      database: "Disconnected"
    });
  }
};

module.exports = { getHealth };
