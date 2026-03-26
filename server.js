import mongoose from "mongoose";
import app from "./app.js";

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("DB conectada"));

app.listen(process.env.PORT, () =>
  console.log("Server corriendo")
);