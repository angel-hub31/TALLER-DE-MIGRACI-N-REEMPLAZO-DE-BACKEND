import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface CustomRequest extends Request {
    usuario?: any;
}

export const validarAuth = (
    req: CustomRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.header("authorization");

    if (!authHeader) {
        res.status(401).json({ error: "Acceso denegado" });
        return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        res.status(401).json({ error: "Acceso denegado" });
        return;
    }

    try {
        const verificado = jwt.verify(
            token,
            process.env.JWT_SECRET || "secreto"
        );

        req.usuario = verificado;

        next();
    } catch (error) {
        res.status(403).json({ error: "Token invalidado o expirado" });
    }
};