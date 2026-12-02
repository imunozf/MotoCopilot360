-- ============================================================================
-- BASE DE DATOS: MOTOCOPILOT 360 - INICIO DE SESION DE USUARIO
-- Compatible con MySQL / MariaDB
-- ============================================================================

CREATE DATABASE IF NOT EXISTS motocopilot_360
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE motocopilot_360;

-- Tabla unica de usuarios con nombre de usuario y contrasena
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Registros de ejemplo
INSERT INTO usuarios (nombre_usuario, password_hash) VALUES
('piloto360', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('admin_mc360', '$2y$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm')
ON DUPLICATE KEY UPDATE nombre_usuario = VALUES(nombre_usuario);
