import { type Request, type Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../database/prisma.js";

// Importamos CustomRequest para poder acceder a req.usuario en la ruta del perfil
import { type CustomRequest } from "../middleware/auth.middleware.js";

// ========================================
// LOGIN DE USUARIO
// ========================================
export const login = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { username, password } = req.body;

    try {
        // Validar datos recibidos
        if (!username || !password) {
            res.status(400).json({
                error: "El username y la contraseña son obligatorios"
            });
            return;
        }

        // Buscar usuario por username
        const usuario = await prisma.usuarios.findUnique({
            where: {
                username
            }
        });

        // Usuario no encontrado
        if (!usuario) {
            res.status(401).json({
                error: "Usuario o contraseña incorrectos"
            });
            return;
        }

        // Comparar contraseña
        const passwordCorrecto = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordCorrecto) {
            res.status(401).json({
                error: "Usuario o contraseña incorrectos"
            });
            return;
        }

        // Crear token JWT
        const token = jwt.sign(
            {
                id: usuario.id.toString(),
                username: usuario.username,
                rol: usuario.rol
            },
            process.env.JWT_SECRET || "secreto",
            {
                expiresIn: "2h"
            }
        );

        res.status(200).json({
            mensaje: "Login exitoso",
            token,
            usuario: {
                id: usuario.id.toString(),
                username: usuario.username,
                rol: usuario.rol
            }
        });

    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({
            error: "Error en el servidor al intentar iniciar sesión"
        });
    }
};


// ========================================
// REGISTRAR NUEVO USUARIO
// (Soluciona el error 404 del botón "Crear Cuenta")
// ========================================
export const registrarUsuario = async (
    req: Request,
    res: Response
): Promise<void> => {

    const { username, password, rol } = req.body;

    try {
        if (!username || !password) {
            res.status(400).json({ error: "El username y la contraseña son obligatorios" });
            return;
        }

        // 1. Verificar si el usuario ya existe
        const existeUsuario = await prisma.usuarios.findUnique({
            where: { username }
        });

        if (existeUsuario) {
            res.status(400).json({ error: "El usuario ya existe" });
            return;
        }

        // 2. Encriptar la contraseña con bcrypt antes de guardarla
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 3. Crear el usuario en la base de datos
        const nuevoUsuario = await prisma.usuarios.create({
            data: {
                username,
                password: hashedPassword,
                rol: rol || "USER"
            }
        });

        // Respuesta exitosa
        res.status(201).json({
            mensaje: "Usuario creado exitosamente",
            usuario: {
                id: nuevoUsuario.id.toString(), // Convertimos el BigInt a String
                username: nuevoUsuario.username,
                rol: nuevoUsuario.rol
            }
        });

    } catch (error) {
        console.error("Error al registrar:", error);
        res.status(500).json({ error: "Error interno del servidor al registrar usuario" });
    }
};


// ========================================
// OBTENER PERFIL
// (Soluciona el error 404 al redirigir tras el login)
// ========================================
export const obtenerPerfil = (
    req: CustomRequest,
    res: Response
): void => {
    
    // El middleware validarAuth ya decodificó el token y lo puso en req.usuario
    if (req.usuario) {
        res.status(200).json(req.usuario);
    } else {
        res.status(404).json({ error: "Perfil no encontrado" });
    }
    
};