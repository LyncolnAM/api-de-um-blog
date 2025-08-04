import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { connectDb } from "./database/index.js";

import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/post.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);

// Conectar ao banco e subir o servidor
connectDb().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`🚀 Server rodando na porta ${process.env.PORT}`);
  });
});
