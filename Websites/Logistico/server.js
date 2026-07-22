import { app, PORT } from "./app.js";
import mongoose from "mongoose";

const DB = process.env.DB.replace("<PASSWORD>", process.env.DB_PASS);

mongoose.connect(DB).then((con) => {
  // console.log(con);
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT: ${PORT}`);
});

// Test
