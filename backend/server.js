const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb+srv://yatritrivedi3135_db_user:mongo_db@cluster0.me9ehos.mongodb.net/?appName=Cluster0"
).then(() => console.log("MongoDB Atlas Connected"));

app.use("/api/auth", require("./routes/authRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));
