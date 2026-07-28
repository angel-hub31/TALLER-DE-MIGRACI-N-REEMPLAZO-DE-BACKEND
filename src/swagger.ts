import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { type Application } from "express";
import { info } from "node:console";
import { version } from "node:os";

const option = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Api de Celular",
            version: "1.0.0",
            description: "Documento de la API REST para gestionar celulares"
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: ["./src/routes/*.ts"]
};
const swaggerSpec = swaggerJSDoc(option)

export const swaggerDocs= (app: Application, port: number)=>{
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

    console.log(`Documentacion disponible en http://localhost:${port}/api-docs`);
}