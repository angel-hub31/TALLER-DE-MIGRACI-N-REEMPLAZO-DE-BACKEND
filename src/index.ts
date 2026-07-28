import express from "express";
import cors from "cors";

import authRouter from "./routes/auth.js";
import { swaggerDocs } from "./swagger.js";

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensaje: "API funcionando correctamente"});
});

app.use("/", authRouter);

app.listen(PORT, () => {
    // Se corrigió el cierre del console.log
    console.log(`Servidor levantado en el puerto ${PORT}`);
    swaggerDocs(app, PORT);
});