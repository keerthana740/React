const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://keerthanasunil2004_db_user:8Ik02y64UB5Noyif@cluster0.qcziebo.mongodb.net/")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/auth", require("./routes/authRoutes"));

app.use("/products", require("./routes/productRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});