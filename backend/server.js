require("dotenv").config();
const express = require("express");
const cors = require("cors");

const visitorRoutes = require("./routes/visitors");
const authRoutes = require("./routes/auth");
const afterHoursRoutes = require("./routes/afterHours");
const usersRoutes = require("./routes/users"); 

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/visitors", visitorRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/after-hours", afterHoursRoutes);
app.use("/api/users", usersRoutes); 

app.listen(5000, () => {
  console.log("Server running on port 5000");
});