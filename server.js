/**
 * server.js
 * Objek Kajian: Service Provisioning and Automation
 * Deskripsi: Simple API Service untuk demonstrasi automasi layanan.
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk logging sederhana
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Endpoint Utama (Health Check)
app.get('/', (req, res) => {
    res.json({
        status: "Layanan Berhasil Dijalankan",
        message: "API ini berjalan di dalam container Docker.",
        metadata: {
            timestamp: new Date().toISOString(),
            node_version: process.version,
            environment: process.env.NODE_ENV || 'development'
        }
    });
});

// Endpoint Simulasi Data
app.get('/info', (req, res) => {
    res.json({
        topic: "Service Provisioning and Automation",
        tools: ["Docker", "Jenkins", "Ansible", "Terraform", "Git"],
        student: "Fathur Ghani Sakha"
    });
});

app.listen(PORT, () => {
    console.log(`Server aktif pada http://localhost:${PORT}`);
});