import { Router } from "express";
import multer from "multer";

// Importamos los controladores de autenticación (incluyendo los nuevos)
import { 
    login, 
    registrarUsuario, 
    obtenerPerfil 
} from "../controllers/auth.controllers.js";

// Importamos los controladores de celulares
import {
    obtenerCelulares,
    registrarCelulares,
    obtenerFotoCelular,
    eliminarCelular
} from "../controllers/celular.controllers.js";

// Importamos el middleware de validación
import { validarAuth } from "../middleware/auth.middleware.js";

const router = Router();

// ========================================
// CONFIGURACIÓN DE MULTER
// ========================================

const upload = multer({
    storage: multer.memoryStorage()
});


// ========================================
// RUTAS DE AUTENTICACIÓN Y PERFIL
// ========================================

// LOGIN
// POST /auth/login
router.post(
    "/login",
    login
);

// REGISTRAR NUEVO USUARIO
// POST /auth/registrar
router.post(
    "/registrar",
    registrarUsuario
);

// OBTENER DATOS DEL PERFIL LOGUEADO
// GET /auth/perfil
router.get(
    "/perfil",
    validarAuth,
    obtenerPerfil
);


// ========================================
// RUTAS DE CELULARES
// ========================================

// Obtener todos los celulares
// GET /auth/celulares
router.get(
    "/celulares",
    validarAuth,
    obtenerCelulares
);


// Obtener foto de un celular
// GET /auth/celulares/:id/foto
router.get(
    "/celulares/:id/foto",
    validarAuth,
    obtenerFotoCelular
);


// Registrar celular
// POST /auth/celulares/registrar
router.post(
    "/celulares/registrar",
    validarAuth,
    upload.single("file"),
    registrarCelulares
);


router.delete(
    "/celulares/:id",
    validarAuth,
    eliminarCelular
);


export default router;