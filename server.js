const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Sirve los archivos del frontend

// --- CONFIGURACIÓN DE BASE DE DATOS ---
// Nota: Para producción en Render, usarás variables de entorno
const db = mysql.createConnection({
    host: 'localhost',      // Cambiar si es necesario
    user: 'root',           // Tu usuario de MySQL
    password: '',           // Tu contraseña de MySQL
    database: 'autoescuela_eldorado'
});

// Conectar a la DB
db.connect(err => {
    if (err) {
        console.error('Error conectando a MySQL:', err);
        console.log('⚠️  MODO SIN BASE DE DATOS ACTIVADO (Solo para pruebas) ⚠️');
    } else {
        console.log('✅ Conectado a la Base de Datos MySQL');
    }
});

// --- RUTAS DE LA API (Endpoints) ---

// 1. Obtener Vehículos (Simulamos datos si no hay DB para que veas el ejemplo)
app.get('/api/vehiculos', (req, res) => {
    if (db.state === 'disconnected') {
        // Datos falsos para probar si no tienes MySQL activado
        return res.json([
            { id: 1, marca: 'Fiat (Mock)', modelo: 'Cronos', tipo: 'Automovil', estado: 'Disponible' },
            { id: 2, marca: 'John Deere (Mock)', modelo: 'Tractor', tipo: 'Agricola', estado: 'Mantenimiento' }
        ]);
    }

    db.query('SELECT * FROM vehiculos', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. Obtener Usuarios
app.get('/api/usuarios', (req, res) => {
    if (db.state === 'disconnected') return res.json([]); 
    db.query('SELECT * FROM usuarios', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});