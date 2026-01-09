# APLIKASI KUNJUNGAN KESEHATAN KLINIK SEJAHTERA
## Sistem Manajemen Kunjungan Kesehatan Berbasis Web

---

## 📋 DESKRIPSI PROJECT

Aplikasi Kunjungan Kesehatan Klinik Sejahtera adalah sistem informasi berbasis web yang dirancang untuk mengelola data kunjungan pasien di klinik atau puskesmas. Aplikasi ini dibangun menggunakan Spring Boot dengan database MongoDB dan dilengkapi dengan fitur chatbot AI menggunakan Mistral API.

### Fitur Utama:
1. **Sistem Autentikasi** - Login dengan validasi username dan password
2. **CRUD Data Kunjungan** - Create, Read, Update, Delete data pasien
3. **Pencarian Data** - Search bar untuk mencari data pasien
4. **Chatbot AI** - Asisten kesehatan menggunakan Mistral AI
5. **UI Modern** - Tampilan responsive dengan tema putih-biru kesehatan

---

## 🏗️ STRUKTUR PROJECT

```
klinik-sejahtera/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── klinik/
│   │   │           ├── KlinikSejahteraApplication.java  # Main Application
│   │   │           │
│   │   │           ├── model/                           # Entity Models
│   │   │           │   ├── User.java                    # User entity
│   │   │           │   └── Kunjungan.java               # Kunjungan entity
│   │   │           │
│   │   │           ├── repository/                      # MongoDB Repositories
│   │   │           │   ├── UserRepository.java          
│   │   │           │   └── KunjunganRepository.java     
│   │   │           │
│   │   │           ├── service/                         # Business Logic
│   │   │           │   ├── AuthService.java             # Authentication service
│   │   │           │   ├── KunjunganService.java        # Kunjungan CRUD service
│   │   │           │   └── MistralService.java          # Mistral AI service
│   │   │           │
│   │   │           └── controller/                      # Web Controllers
│   │   │               ├── AuthController.java          # Login/Logout controller
│   │   │               ├── KunjunganController.java     # CRUD controller
│   │   │               └── ChatbotController.java       # Chatbot API controller
│   │   │
│   │   └── resources/
│   │       ├── application.properties                   # App Configuration
│   │       │
│   │       ├── static/                                  # Static Resources
│   │       │   ├── css/
│   │       │   │   └── style.css                        # Main stylesheet
│   │       │   └── js/
│   │       │       └── script.js                        # JavaScript functions
│   │       │
│   │       └── templates/                               # Thymeleaf Templates
│   │           ├── login.html                           # Login page
│   │           ├── dashboard.html                       # Dashboard page
│   │           ├── chatbot.html                         # Chatbot page
│   │           └── kunjungan/
│   │               ├── list.html                        # List kunjungan
│   │               └── form.html                        # Form add/edit
│   │
│   └── test/                                            # Unit tests (optional)
│
└── pom.xml                                              # Maven dependencies

```

---

## 🛠️ TEKNOLOGI YANG DIGUNAKAN

### Backend:
- **Java 17** - Programming language
- **Spring Boot 3.2.1** - Framework backend
- **Spring Web** - RESTful web services
- **Spring Data MongoDB** - Database integration
- **Thymeleaf** - Template engine
- **Maven** - Build tool

### Frontend:
- **HTML5** - Structure
- **CSS3** - Styling (Custom design dengan tema kesehatan)
- **JavaScript** - Client-side interactivity
- **Thymeleaf** - Server-side rendering

### Database:
- **MongoDB** - NoSQL database

### External API:
- **Mistral AI** - Large Language Model untuk chatbot
- **OkHttp** - HTTP client untuk API calls

---

## 📦 INSTALASI DAN SETUP

### 1. Persiapan Sistem

#### A. Install Java Development Kit (JDK)
1. Download JDK 17 atau lebih tinggi dari [Oracle](https://www.oracle.com/java/technologies/downloads/) atau [OpenJDK](https://adoptium.net/)
2. Install JDK
3. Verifikasi instalasi:
   ```bash
   java -version
   ```

#### B. Install Maven
1. Download Maven dari [Apache Maven](https://maven.apache.org/download.cgi)
2. Extract dan setup environment variable
3. Verifikasi instalasi:
   ```bash
   mvn -version
   ```

#### C. Install MongoDB
1. Download MongoDB Community Server dari [MongoDB](https://www.mongodb.com/try/download/community)
2. Install MongoDB dengan konfigurasi default
3. MongoDB akan berjalan di port **27017**

### 2. Setup Database MongoDB

#### A. Jalankan MongoDB
1. Buka Command Prompt atau Terminal
2. Jalankan MongoDB Shell:
   ```bash
   mongosh
   ```

#### B. Buat Database dan Collections
Jalankan perintah berikut di MongoDB Shell:

```javascript
// 1. Pilih/buat database
use klinik_sejahtera

// 2. Buat collection users
db.createCollection("users")

// 3. Insert data user untuk login
db.users.insertMany([
  {
    username: "admin",
    password: "admin123",
    fullName: "Administrator Klinik",
    role: "admin"
  },
  {
    username: "petugas",
    password: "petugas123",
    fullName: "Petugas Klinik",
    role: "staff"
  },
  {
    username: "dokter",
    password: "dokter123",
    fullName: "Dr. Ahmad Wijaya",
    role: "doctor"
  }
])

// 4. Buat collection kunjungan
db.createCollection("kunjungan")

// 5. Insert sample data kunjungan (opsional)
db.kunjungan.insertMany([
  {
    namaPasien: "Budi Santoso",
    umur: 35,
    keluhan: "Demam tinggi dan batuk",
    tanggalKunjungan: ISODate("2025-01-08"),
    dokter: "Dr. Ahmad Wijaya, Sp.PD",
    poli: "Poli Umum"
  },
  {
    namaPasien: "Siti Rahma",
    umur: 28,
    keluhan: "Sakit kepala berkepanjangan",
    tanggalKunjungan: ISODate("2025-01-09"),
    dokter: "Dr. Linda Kartika, Sp.JP",
    poli: "Poli Umum"
  }
])

// 6. Verifikasi data
db.users.find().pretty()
db.kunjungan.find().pretty()

// 7. Keluar dari MongoDB Shell
exit
```

#### C. Verifikasi dengan MongoDB Compass (GUI)
1. Buka MongoDB Compass
2. Connect ke `mongodb://localhost:27017`
3. Pilih database `klinik_sejahtera`
4. Pastikan ada 2 collections: `users` dan `kunjungan`

### 3. Setup Project Spring Boot

#### A. Clone atau Extract Project
```bash
cd /path/to/klinik-sejahtera
```

#### B. Konfigurasi application.properties
File sudah dikonfigurasi dengan setting default:
```properties
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=klinik_sejahtera
```

Jika MongoDB Anda menggunakan authentication, tambahkan:
```properties
spring.data.mongodb.username=your_username
spring.data.mongodb.password=your_password
spring.data.mongodb.authentication-database=admin
```

#### C. Build Project dengan Maven
```bash
mvn clean install
```

### 4. Menjalankan Aplikasi

#### A. Menggunakan Maven
```bash
mvn spring-boot:run
```

#### B. Menggunakan JAR File
```bash
# Build JAR
mvn clean package

# Run JAR
java -jar target/klinik-sejahtera-1.0.0.jar
```

#### C. Menggunakan IDE (IntelliJ IDEA / Eclipse / VS Code)
1. Import project sebagai Maven project
2. Wait for dependencies to download
3. Run `KlinikSejahteraApplication.java`

### 5. Akses Aplikasi

Buka browser dan akses:
```
http://localhost:8080
```

**Login Credentials:**
- Username: `admin` | Password: `admin123`
- Username: `petugas` | Password: `petugas123`
- Username: `dokter` | Password: `dokter123`

---

## 🎯 CARA MENGGUNAKAN APLIKASI

### 1. Login
1. Buka `http://localhost:8080`
2. Masukkan username dan password
3. Klik tombol **Login**

### 2. Dashboard
Setelah login berhasil, Anda akan diarahkan ke Dashboard dengan 2 menu:
- **Kelola Data Pasien** - Menuju halaman CRUD kunjungan
- **Asisten Kesehatan AI** - Menuju halaman chatbot

### 3. Kelola Data Kunjungan Pasien

#### A. Melihat Daftar Kunjungan
- Klik menu **Kelola Data Pasien**
- Semua data kunjungan akan ditampilkan dalam tabel

#### B. Mencari Data
- Gunakan search bar di atas tabel
- Ketik nama pasien, keluhan, atau nama dokter
- Klik tombol **Cari**

#### C. Tambah Data Baru
1. Klik tombol **Tambah Data**
2. Isi form:
   - Nama Pasien
   - Umur
   - Keluhan/Gejala
   - Tanggal Kunjungan (gunakan date picker)
   - Pilih Dokter dari dropdown
   - Pilih Poli dari dropdown
3. Klik **Simpan Data**

#### D. Edit Data
1. Klik tombol **Edit** pada baris data yang ingin diubah
2. Ubah data yang diperlukan
3. Klik **Simpan Data**

#### E. Hapus Data
1. Klik tombol **Hapus** pada baris data
2. Konfirmasi penghapusan
3. Data akan dihapus dari database

### 4. Chatbot AI

#### A. Mengakses Chatbot
- Dari Dashboard, klik **Asisten Kesehatan AI**

#### B. Menggunakan Chatbot
1. Ketik pertanyaan di input box
2. Klik **Kirim** atau tekan Enter
3. Tunggu respons dari AI
4. Chat history akan tersimpan selama session

#### C. Contoh Pertanyaan:
- "Apa gejala demam berdarah?"
- "Bagaimana cara mencegah flu?"
- "Apa penyebab sakit kepala?"
- "Tips hidup sehat"

### 5. Logout
Klik tombol **Logout** di navbar untuk keluar dari aplikasi

---

## 🎨 DESAIN DAN TEMA

### Color Palette (Tema Kesehatan):
- **Primary Blue**: `#2563eb` - Tombol utama, header
- **Light Blue**: `#dbeafe` - Background elemen
- **White**: `#ffffff` - Background utama
- **Gray**: `#f3f4f6` - Background alternatif
- **Success Green**: `#10b981` - Tombol tambah
- **Danger Red**: `#ef4444` - Tombol hapus, logout
- **Warning Yellow**: `#f59e0b` - Tombol edit

### Font:
- **Segoe UI** - Modern, clean, dan mudah dibaca

### UI Components:
- **Rounded corners** - Border radius 8-16px
- **Shadows** - Subtle box-shadow untuk depth
- **Gradients** - Linear gradient pada tombol dan header
- **Responsive** - Mobile-friendly design

---

## 🔧 KONFIGURASI MISTRAL API

### Mendapatkan API Key:
1. Kunjungi [Mistral AI](https://mistral.ai/)
2. Buat akun dan dapatkan API key
3. Update di `application.properties`:
   ```properties
   mistral.api.key=YOUR_API_KEY_HERE
   ```

### Mengubah Model:
Ubah di `application.properties`:
```properties
mistral.api.model=mistral-small        # Model kecil, cepat
# atau
mistral.api.model=mistral-large-latest  # Model besar, lebih akurat
```

---

## 🐛 TROUBLESHOOTING

### 1. MongoDB Connection Failed
**Problem:** `MongoSocketOpenException: Exception opening socket`

**Solution:**
- Pastikan MongoDB service berjalan
- Check port 27017 tidak digunakan aplikasi lain
- Verifikasi connection string di application.properties

### 2. Port 8080 Already in Use
**Problem:** `Port 8080 was already in use`

**Solution:**
- Ubah port di application.properties:
  ```properties
  server.port=8081
  ```
- Atau stop aplikasi yang menggunakan port 8080

### 3. Login Gagal
**Problem:** Username/password salah terus

**Solution:**
- Verifikasi data di MongoDB:
  ```javascript
  db.users.find()
  ```
- Pastikan username dan password match (case-sensitive)

### 4. Chatbot Tidak Merespons
**Problem:** Loading terus atau error

**Solution:**
- Check API key Mistral valid
- Verifikasi koneksi internet
- Check console browser untuk error details

### 5. CSS/JS Tidak Load
**Problem:** Tampilan berantakan

**Solution:**
- Clear browser cache
- Restart aplikasi
- Verifikasi file ada di `src/main/resources/static/`

---

## 📊 STRUKTUR DATABASE

### Collection: users
```json
{
  "_id": ObjectId("..."),
  "username": "admin",
  "password": "admin123",
  "fullName": "Administrator Klinik",
  "role": "admin"
}
```

### Collection: kunjungan
```json
{
  "_id": ObjectId("..."),
  "namaPasien": "Budi Santoso",
  "umur": 35,
  "keluhan": "Demam tinggi dan batuk",
  "tanggalKunjungan": ISODate("2025-01-08T00:00:00.000Z"),
  "dokter": "Dr. Ahmad Wijaya, Sp.PD",
  "poli": "Poli Umum"
}
```

---

## 🚀 PENGEMBANGAN LANJUTAN

### Fitur yang Bisa Ditambahkan:
1. **Role-based Access Control** - Izin berbeda untuk admin, dokter, petugas
2. **Export Data** - Export ke Excel/PDF
3. **Grafik Statistik** - Dashboard dengan charts
4. **Notifikasi Email** - Email reminder untuk jadwal
5. **History Log** - Audit trail perubahan data
6. **Password Encryption** - Bcrypt untuk keamanan
7. **Pagination** - Untuk data banyak
8. **Advanced Search** - Filter by date range, dokter, poli
9. **Profile Management** - Edit profile user
10. **Rekam Medis Lengkap** - Diagnosis, obat, tindakan

---

## 📝 CATATAN PENTING

### Security Notes:
⚠️ **PENTING**: Aplikasi ini adalah contoh pembelajaran. Untuk production:
1. **JANGAN** simpan password plain text - gunakan BCrypt
2. **GUNAKAN** HTTPS untuk production
3. **TAMBAHKAN** input validation & sanitization
4. **IMPLEMENTASIKAN** CSRF protection
5. **GUNAKAN** environment variables untuk API keys
6. **TAMBAHKAN** rate limiting untuk API

### Best Practices:
✅ Selalu backup database sebelum update major
✅ Test di environment development sebelum deploy
✅ Monitor logs untuk error
✅ Update dependencies secara berkala
✅ Dokumentasikan setiap perubahan

---

## 👥 KONTRIBUTOR

**Dibuat oleh:** Laura Isma Ammelia (714251009)  
**Program Studi:** D4 Teknik Informatika  
**Universitas:** Logistik dan Bisnis Internasional  
**Tahun:** 2025

---

## 📄 LISENSI

Project ini dibuat untuk keperluan pembelajaran dan tugas akademik.

---

## 📞 SUPPORT

Jika ada pertanyaan atau issue:
1. Check dokumentasi ini terlebih dahulu
2. Review troubleshooting section
3. Hubungi dosen pembimbing

---

**Selamat menggunakan Aplikasi Kunjungan Kesehatan Klinik Sejahtera!** 🏥💙
