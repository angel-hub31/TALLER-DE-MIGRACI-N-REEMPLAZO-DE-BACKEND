import { type Request, type Response } from "express";
import prisma from "../database/prisma.js";

// ========================================
// OBTENER TODOS LOS CELULARES
// ========================================

export const obtenerCelulares = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const celulares = await prisma.celulares.findMany({
            select: {
                id: true,
                marca: true,
                modelo: true,
                detalle: true,
                mime_type: true
            }
        });

        res.status(200).json(celulares);

    } catch (error) {
        console.error("Error al obtener celulares:", error);
        res.status(500).json({
            error: "Error al obtener los celulares"
        });
    }
};

// ========================================
// REGISTRAR CELULAR
// ========================================

export const registrarCelulares = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { marca, modelo, detalle } = req.body;
        const archivo = req.file;

        // Validar imagen
        if (!archivo) {
            res.status(400).json({
                error: "Debe seleccionar una foto"
            });
            return;
        }

        // Crear celular
        const nuevoCelular = await prisma.celulares.create({
            data: {
                marca,
                modelo,
                detalle,
                mime_type: archivo.mimetype,
                foto: archivo.buffer
            }
        });

        res.status(201).json({
            mensaje: "Celular registrado correctamente",
            celular: {
                id: nuevoCelular.id,
                marca: nuevoCelular.marca,
                modelo: nuevoCelular.modelo,
                detalle: nuevoCelular.detalle,
                mime_type: nuevoCelular.mime_type
            }
        });

    } catch (error) {
        console.error("Error al registrar celular:", error);
        res.status(500).json({
            error: "Error al registrar celular"
        });
    }
};

// ========================================
// OBTENER FOTO DE UN CELULAR
// ========================================

export const obtenerFotoCelular = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;

        const celular = await prisma.celulares.findUnique({
            where: {
                id: Number(id)
            },
            select: {
                foto: true,
                mime_type: true
            }
        });

        // Celular no encontrado
        if (!celular) {
            res.status(404).json({
                error: "Celular no encontrado"
            });
            return;
        }

        // El celular existe pero no tiene foto
        if (!celular.foto) {
            res.status(404).json({
                error: "El celular no tiene una foto"
            });
            return;
        }

        // Establecer tipo de contenido
        res.setHeader(
            "Content-Type",
            celular.mime_type || "application/octet-stream"
        );

        // Enviar imagen
        res.send(celular.foto);

    } catch (error) {
        console.error("Error al obtener la imagen:", error);
        res.status(500).json({
            error: "Error al obtener la imagen"
        });
    }
};

// ========================================
// ELIMINAR CELULAR
// ========================================

export const eliminarCelular = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;

        // 1. Verificar si el celular existe antes de intentar borrarlo
        const celularExistente = await prisma.celulares.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!celularExistente) {
            res.status(404).json({
                error: "Celular no encontrado"
            });
            return;
        }

        // 2. Eliminar el registro de la base de datos
        await prisma.celulares.delete({
            where: {
                id: Number(id)
            }
        });

        res.status(200).json({
            mensaje: "Celular eliminado correctamente"
        });

    } catch (error) {
        console.error("Error al eliminar celular:", error);
        res.status(500).json({
            error: "Error en el servidor al intentar eliminar el celular"
        });
    }
};

// ========================================
// ACTUALIZAR CELULAR
// ========================================

export const actualizarCelular = async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { id } = req.params;
        const { marca, modelo, detalle } = req.body;

        // 1. Verificar si el celular existe antes de actualizarlo
        const celularExistente = await prisma.celulares.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!celularExistente) {
            res.status(404).json({
                error: "Celular no encontrado"
            });
            return;
        }

        // 2. Actualizar el registro en la base de datos con Prisma
        const celularActualizado = await prisma.celulares.update({
            where: {
                id: Number(id)
            },
            data: {
                marca,
                modelo,
                detalle
            }
        });

        res.status(200).json({ 
            mensaje: "Celular actualizado correctamente",
            celular: celularActualizado 
        });

    } catch (error) {
        console.error("Error al actualizar el celular:", error);
        res.status(500).json({ 
            error: "Error interno del servidor al actualizar el celular" 
        });
    }
};