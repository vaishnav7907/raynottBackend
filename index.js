const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const { connection } = require("./mongodbConfig/configuration");
const router= require("./router/raynottRouter")
const cors = require("cors");

const app = express();
connection();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
  }),
);

app.use(express.json());
app.use("/Raynott", router);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
