import dotenv from "dotenv";
import { app } from "./app.js";
import connection from "./utils/db.js";

dotenv.config();

app.listen(process.env.PORT || 8000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});

