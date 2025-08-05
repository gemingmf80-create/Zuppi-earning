const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const walletRoutes = require("./routes/wallet");
const referralRoutes = require("./routes/referral");
const gameRoutes = require("./routes/gameRoutes");

app.use("/api/users", userRoutes);
app.use("/wallet", walletRoutes);
app.use("/referral", referralRoutes);
app.use("/games", gameRoutes);

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log(err));