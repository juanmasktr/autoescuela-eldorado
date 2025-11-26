CREATE DATABASE IF NOT EXISTS autoescuela_eldorado;
USE autoescuela_eldorado;

-- Tabla de Usuarios (Administradores, Instructores, Alumnos)
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    rol ENUM('admin', 'instructor', 'alumno') DEFAULT 'alumno'
);

-- Tabla de Vehículos (Tu requerimiento de flota mixta)
CREATE TABLE vehiculos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    matricula VARCHAR(20) UNIQUE,
    marca VARCHAR(50),
    modelo VARCHAR(50),
    tipo ENUM('Automovil', 'Camioneta', 'Agricola') NOT NULL,
    estado ENUM('Disponible', 'Mantenimiento') DEFAULT 'Disponible'
);

-- Datos de prueba
INSERT INTO usuarios (nombre, email, rol) VALUES 
('Juan Pérez', 'juan@eldorado.com', 'admin'),
('Maria Gonzalez', 'maria@alumno.com', 'alumno');

INSERT INTO vehiculos (matricula, marca, modelo, tipo) VALUES 
('AA123BB', 'Fiat', 'Cronos', 'Automovil'),
('AGRO-01', 'John Deere', 'Tractor 5E', 'Agricola');