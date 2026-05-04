require("dotenv").config();
require('../middleware/auth/auth.middleware');
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

//////////// DB ulash///////////////
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

//////////// Routes /////////////////
app.use("/cars", require("./router/car.routes"));
app.use("/products", require("./router/product.routes"));

app.listen(3000, () => {
  console.log("Server 3000 da ishlayapti");
});