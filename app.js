const express = require("express");
const app = express();

app.get("/search", (req, res) => {
  const name = req.query.name;

  // Vulnerable SQL Query (for demo)
  const query = "SELECT * FROM users WHERE name = '" + name + "'";
  
  res.send("Query executed successfully");

});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
