import { Router } from "express";
import multer from "multer";
import {login,registrarUsuario,obtenerPerfil} from "../controllers/auth.controllers.js";
import {obtenerCelulares,registrarCelulares,obtenerFotoCelular,eliminarCelular,actualizarCelular} from "../controllers/celular.controllers.js";
import { validarAuth } from "../middleware/auth.middleware.js";
const router = Router();

// ========================================
// CONFIGURACIÓN DE MULTER
// ========================================

const upload = multer({
    storage: multer.memoryStorage()
});


// ========================================
// LOGIN
// ========================================

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica un usuario y genera un token JWT.
 *     tags:
 *       - Autenticación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Login realizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Login exitoso
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 usuario:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "1"
 *                     username:
 *                       type: string
 *                       example: admin
 *                     rol:
 *                       type: string
 *                       example: USER
 *       400:
 *         description: El username y la contraseña son obligatorios.
 *       401:
 *         description: Usuario o contraseña incorrectos.
 *       500:
 *         description: Error interno del servidor.
 */
router.post("/login", login);


// ========================================
// REGISTRAR USUARIO
// ========================================

/**
 * @swagger
 * /registrar:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     description: Crea un nuevo usuario en el sistema y almacena la contraseña de forma encriptada.
 *     tags:
 *       - Autenticación
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 example: usuario123
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "123456"
 *               rol:
 *                 type: string
 *                 example: USER
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Usuario creado exitosamente
 *                 usuario:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "1"
 *                     username:
 *                       type: string
 *                       example: usuario123
 *                     rol:
 *                       type: string
 *                       example: USER
 *       400:
 *         description: Datos obligatorios faltantes o el usuario ya existe.
 *       500:
 *         description: Error interno del servidor.
 */
router.post("/registrar", registrarUsuario);


// ========================================
// OBTENER PERFIL
// ========================================

/**
 * @swagger
 * /perfil:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     description: Devuelve la información del usuario obtenida desde el token JWT.
 *     tags:
 *       - Autenticación
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "1"
 *                 username:
 *                   type: string
 *                   example: admin
 *                 rol:
 *                   type: string
 *                   example: USER
 *       401:
 *         description: Token no proporcionado o inválido.
 *       404:
 *         description: Perfil no encontrado.
 */
router.get("/perfil", validarAuth, obtenerPerfil);


// ========================================
// OBTENER TODOS LOS CELULARES
// ========================================

/**
 * @swagger
 * /celulares:
 *   get:
 *     summary: Obtener todos los celulares
 *     description: Obtiene la lista de celulares registrados en el sistema. Requiere autenticación mediante JWT.
 *     tags:
 *       - Celulares
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de celulares obtenida exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   marca:
 *                     type: string
 *                     example: Samsung
 *                   modelo:
 *                     type: string
 *                     example: Galaxy S24
 *                   detalle:
 *                     type: string
 *                     example: Celular de alta gama con pantalla AMOLED.
 *                   mime_type:
 *                     type: string
 *                     example: image/jpeg
 *       401:
 *         description: Token no proporcionado o inválido.
 *       500:
 *         description: Error al obtener los celulares.
 */
router.get("/celulares", validarAuth, obtenerCelulares);


// ========================================
// OBTENER FOTO DE UN CELULAR
// ========================================

/**
 * @swagger
 * /celulares/{id}/foto:
 *   get:
 *     summary: Obtener la foto de un celular
 *     description: Obtiene la imagen almacenada de un celular específico.
 *     tags:
 *       - Celulares
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID del celular.
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Imagen del celular obtenida correctamente.
 *         content:
 *           image/jpeg:
 *             schema:
 *               type: string
 *               format: binary
 *           image/png:
 *             schema:
 *               type: string
 *               format: binary
 *       401:
 *         description: Token no proporcionado o inválido.
 *       404:
 *         description: Celular no encontrado o el celular no tiene una foto.
 *       500:
 *         description: Error al obtener la imagen.
 */
router.get("/celulares/:id/foto",validarAuth,obtenerFotoCelular
);


// ========================================
// REGISTRAR CELULAR
// ========================================

/**
 * @swagger
 * /celulares/registrar:
 *   post:
 *     summary: Registrar un nuevo celular
 *     description: Registra un celular junto con su imagen. Requiere autenticación mediante JWT.
 *     tags:
 *       - Celulares
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - marca
 *               - modelo
 *               - detalle
 *               - file
 *             properties:
 *               marca:
 *                 type: string
 *                 example: Samsung
 *               modelo:
 *                 type: string
 *                 example: Galaxy S24
 *               detalle:
 *                 type: string
 *                 example: Celular de alta gama con 256GB de almacenamiento.
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: Imagen del celular.
 *     responses:
 *       201:
 *         description: Celular registrado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Celular registrado correctamente
 *                 celular:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     marca:
 *                       type: string
 *                       example: Samsung
 *                     modelo:
 *                       type: string
 *                       example: Galaxy S24
 *                     detalle:
 *                       type: string
 *                       example: Celular de alta gama.
 *                     mime_type:
 *                       type: string
 *                       example: image/jpeg
 *       400:
 *         description: Debe seleccionar una foto.
 *       401:
 *         description: Token no proporcionado o inválido.
 *       500:
 *         description: Error al registrar celular.
 */
router.post("/celulares/registrar",validarAuth,upload.single("file"), registrarCelulares
);

// ========================================
// ACTUALIZAR CELULAR
// ========================================

/**
 * @swagger
 * /celulares/{id}:
 *   put:
 *     summary: Actualizar un celular
 *     description: Actualiza los datos de un celular existente mediante su ID.
 *     tags:
 *       - Celulares
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID del celular que se desea actualizar.
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               marca:
 *                 type: string
 *                 example: Samsung
 *               modelo:
 *                 type: string
 *                 example: Galaxy S24 Ultra
 *               detalle:
 *                 type: string
 *                 example: Actualización de detalles del equipo.
 *     responses:
 *       200:
 *         description: Celular actualizado correctamente.
 *       401:
 *         description: Token no proporcionado o inválido.
 *       404:
 *         description: Celular no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.put("/celulares/:id", validarAuth, actualizarCelular); // Asegúrate de crear e importar "actualizarCelular"


// ========================================
// ELIMINAR CELULAR
// ========================================

/**
 * @swagger
 * /celulares/{id}:
 *   delete:
 *     summary: Eliminar un celular
 *     description: Elimina un celular registrado en el sistema mediante su ID.
 *     tags:
 *       - Celulares
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: ID del celular que se desea eliminar.
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Celular eliminado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 mensaje:
 *                   type: string
 *                   example: Celular eliminado correctamente
 *       401:
 *         description: Token no proporcionado o inválido.
 *       404:
 *         description: Celular no encontrado.
 *       500:
 *         description: Error interno del servidor.
 */
router.delete("/celulares/:id",validarAuth, eliminarCelular
);


export default router;