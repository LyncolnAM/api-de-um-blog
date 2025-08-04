import mongoose from "mongoose";
import "dotenv/config";

export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Conectado ao banco de dados!");
  } catch (err) {
    console.error("❌ Erro ao conectar ao banco:", err);
  }
};
