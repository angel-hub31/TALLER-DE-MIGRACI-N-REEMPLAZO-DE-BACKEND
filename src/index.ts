import express from "express";
import cors from "cors";

import authRouter from "./routes/auth.js";

const app = express();

const PORT = 3002;


app.use(cors());

app.use(express.json());


app.get("/", (req, res) => {

    res.json({
        mensaje: "API funcionando correctamente"
    });

});


app.use(
    "/auth",
    authRouter
);


app.listen(
    PORT,
    () => {

        console.log(
            `Servidor levantado en el puerto ${PORT}`
        );

    }
);