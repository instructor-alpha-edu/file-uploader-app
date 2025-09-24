import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/db.js";
import fileRoutes from "./routes/file.routes.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use("/files", fileRoutes);
app.use("/images", express.static("uploads"));

app.listen(PORT, async () => {
  await connectDatabase();
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
