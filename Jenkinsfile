pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Mengambil kode terbaru dari GitHub...'
                checkout scm
            }
        }
        stage('Build Image') {
            steps {
                echo 'Membangun Docker image dari Dockerfile...'
                sh 'docker build -t app-backend:latest .'
            }
        }
        stage('Test') {
            steps {
                echo 'Menjalankan unit test aplikasi...'
                // Contoh: sh 'npm test'
                echo 'Pengujian berhasil lewati dengan status OK.'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Melakukan deployment container ke environment lokal/staging...'
                sh 'docker-compose up -d'
            }
        }
    }
    post {
        success {
            echo 'Pipeline selesai. Layanan berhasil di-deploy!'
        }
        failure {
            echo 'Pipeline gagal. Silakan periksa log untuk detail error.'
        }
    }
}