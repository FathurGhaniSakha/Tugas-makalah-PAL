# Menggunakan image Node.js versi LTS sebagai base image
FROM node:18-alpine

# Menentukan direktori kerja di dalam container
WORKDIR /usr/src/app

# Menyalin file konfigurasi dependensi
COPY package*.json ./

# Menginstal dependensi aplikasi secara otomatis
RUN npm install --production

# Menyalin seluruh source code ke dalam container
COPY . .

# Membuka port 3000 agar dapat diakses dari luar container
EXPOSE 3000

# Perintah untuk menjalankan layanan
CMD ["node", "server.js"]