
const app = require("./app");

// Define the server port
const PORT = process.env.PORT || 3000;

// Start the backend server
app.listen(PORT, () => {
  console.log(`SmartBiz Analytics server running on port ${PORT}`);
});
