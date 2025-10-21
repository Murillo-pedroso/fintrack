import "dotenv/config";                 // carrega o .env no process.env
import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// Pegamos as variáveis "cruas" do process.env
const { PORT: PORT_RAW, MONGO_URI: MONGO_URI_RAW } = process.env;

// Guardas para o TypeScript e para você
if (!MONGO_URI_RAW) {
  console.error("MONGO_URI não definida no .env");
  process.exit(1);
}

// Após a checagem, criamos variáveis "seguras" tipadas como string
const MONGO_URI: string = MONGO_URI_RAW;
const PORT: number = Number(PORT_RAW ?? 3000);

async function start() {
  try {
    await mongoose.connect(MONGO_URI);      // MONGO_URI agora é string garantida
    console.log("Conectado ao MongoDB");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    // logs úteis (opcional)
    mongoose.connection.on("error", (err) => console.error("MongoDB error:", err));
    mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));

    // encerramento gracioso
    process.on("SIGINT", async () => {
      console.log("\nEncerrando...");
      await mongoose.connection.close();
      console.log("Conexão com MongoDB fechada");
      process.exit(0);
    });
  } catch (err) {
    console.error("Falha ao conectar no MongoDB:", err);
    process.exit(1);
  }
}

start();