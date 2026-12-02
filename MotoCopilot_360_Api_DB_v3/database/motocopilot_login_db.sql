-- ============================================================================
-- BASE DE DATOS: MOTOCOPILOT 360 (REGISTRO E INICIO DE SESION)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS motocopilot_360
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE motocopilot_360;

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    activo TINYINT(1) NOT NULL DEFAULT 1,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_acceso TIMESTAMP NULL DEFAULT NULL
) ENGINE=InnoDB;

-- Usuarios iniciales de prueba (contrasenas: 123456 y admin2026)
INSERT IGNORE INTO usuarios (nombre_usuario, password_hash) VALUES
('piloto360', '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),
('admin_mc360', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
