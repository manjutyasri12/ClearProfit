
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const healthRoutes = require("./routes/healthRoutes");

const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");


const app = express();


app.use(helmet());
app.use(cors());

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to SmartBiz Analytics!",
    project: "SmartBiz Analytics"
  });
});

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SmartBiz Analytics API is running!",
    endpoints: [
      "/api",
      "/api/health"
    ]
  });
});



app.use("/api", healthRoutes);


app.use(notFound);


app.use(errorHandler);



module.exports = app;
