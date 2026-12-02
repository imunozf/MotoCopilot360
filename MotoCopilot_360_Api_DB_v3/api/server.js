const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*'
}));
app.use(express.json());

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'motocopilot_360',
    waitForConnections: true,
    connectionLimit: 10
});

// Verificar conexion a la API y a MySQL
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ ok: true, db: 'connected' });
    } catch (error) {
        res.status(500).json({ ok: false, error: 'Error de conexion a MySQL' });
    }
});

// Consultar lista de usuarios registrados (sin exponer password_hash)
app.get('/api/usuarios', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT id_usuario, nombre_usuario, activo, fecha_creacion, ultimo_acceso FROM usuarios ORDER BY id_usuario DESC'
        );
        res.json({ ok: true, usuarios: rows });
    } catch (error) {
        console.error('Error en GET /api/usuarios:', error);
        res.status(500).json({ ok: false, message: 'Error al consultar usuarios.' });
    }
});

// Crear nueva cuenta solo con nombre_usuario y password
app.post('/api/register', async (req, res) => {
    const { nombre_usuario, password } = req.body || {};

    if (!nombre_usuario || !password) {
        return res.status(400).json({
            ok: false,
            message: 'Debes enviar nombre_usuario y password.'
        });
    }

    const cleanUser = String(nombre_usuario).trim();
    const cleanPass = String(password);

    if (cleanUser.length < 3 || cleanUser.length > 50) {
        return res.status(400).json({
            ok: false,
            message: 'El nombre de usuario debe tener entre 3 y 50 caracteres.'
        });
    }

    if (cleanPass.length < 6) {
        return res.status(400).json({
            ok: false,
            message: 'La contrasena debe tener al menos 6 caracteres.'
        });
    }

    try {
        const [existing] = await pool.execute(
            'SELECT id_usuario FROM usuarios WHERE LOWER(nombre_usuario) = LOWER(?) LIMIT 1',
            [cleanUser]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                ok: false,
                message: 'Ese nombre de usuario ya esta registrado.'
            });
        }

        const passwordHash = await bcrypt.hash(cleanPass, 10);
        const [result] = await pool.execute(
            'INSERT INTO usuarios (nombre_usuario, password_hash, ultimo_acceso) VALUES (?, ?, NOW())',
            [cleanUser, passwordHash]
        );

        return res.status(201).json({
            ok: true,
            message: 'Cuenta creada correctamente.',
            user: {
                id_usuario: result.insertId,
                nombre_usuario: cleanUser
            }
        });
    } catch (error) {
        console.error('Error en POST /api/register:', error);
        return res.status(500).json({
            ok: false,
            message: 'Error interno al crear la cuenta.'
        });
    }
});

// Inicio de sesion solo con nombre_usuario y password
app.post('/api/login', async (req, res) => {
    const { nombre_usuario, password } = req.body || {};

    if (!nombre_usuario || !password) {
        return res.status(400).json({
            ok: false,
            message: 'Debes enviar nombre_usuario y password.'
        });
    }

    try {
        const cleanUser = String(nombre_usuario).trim();
        const [rows] = await pool.execute(
            'SELECT id_usuario, nombre_usuario, password_hash, activo FROM usuarios WHERE LOWER(nombre_usuario) = LOWER(?) LIMIT 1',
            [cleanUser]
        );

        if (!rows.length) {
            return res.status(401).json({
                ok: false,
                message: 'Nombre de usuario o contrasena incorrectos.'
            });
        }

        const user = rows[0];

        if (!user.activo) {
            return res.status(403).json({
                ok: false,
                message: 'Esta cuenta se encuentra desactivada.'
            });
        }

        const validPassword = await bcrypt.compare(String(password), user.password_hash);

        if (!validPassword) {
            return res.status(401).json({
                ok: false,
                message: 'Nombre de usuario o contrasena incorrectos.'
            });
        }

        await pool.execute(
            'UPDATE usuarios SET ultimo_acceso = NOW() WHERE id_usuario = ?',
            [user.id_usuario]
        );

        return res.json({
            ok: true,
            user: {
                id_usuario: user.id_usuario,
                nombre_usuario: user.nombre_usuario
            }
        });
    } catch (error) {
        console.error('Error en POST /api/login:', error);
        return res.status(500).json({
            ok: false,
            message: 'Error interno del servidor.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`API MotoCopilot 360 escuchando en http://localhost:${PORT}`);
});
