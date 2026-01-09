// ============================================
// MONGODB SETUP SCRIPT
// Klinik Sejahtera Database Initialization
// ============================================

// 1. Pilih atau buat database
use klinik_sejahtera

// 2. Buat collection users
db.createCollection("users")

// 3. Insert data users untuk login
// Password dalam contoh ini menggunakan plain text
// CATATAN: Untuk production, gunakan hashing (BCrypt)
db.users.insertMany([
  {
    username: "admin",
    password: "admin123",
    fullName: "Administrator Klinik Sejahtera",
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
    fullName: "Dr. Ahmad Wijaya, Sp.PD",
    role: "doctor"
  },
  {
    username: "laura",
    password: "laura123",
    fullName: "Laura Isma Ammelia",
    role: "admin"
  }
])

// 4. Buat collection kunjungan
db.createCollection("kunjungan")

// 5. Insert sample data kunjungan (opsional)
db.kunjungan.insertMany([
  {
    namaPasien: "Budi Santoso",
    umur: 35,
    keluhan: "Demam tinggi selama 3 hari disertai batuk berdahak dan sakit tenggorokan",
    tanggalKunjungan: ISODate("2025-01-08T00:00:00.000Z"),
    dokter: "Dr. Ahmad Wijaya, Sp.PD",
    poli: "Poli Umum"
  },
  {
    namaPasien: "Siti Rahma Wati",
    umur: 28,
    keluhan: "Sakit kepala berkepanjangan, pusing, dan mual",
    tanggalKunjungan: ISODate("2025-01-09T00:00:00.000Z"),
    dokter: "Dr. Linda Kartika, Sp.JP",
    poli: "Poli Umum"
  },
  {
    namaPasien: "Andi Prasetyo",
    umur: 45,
    keluhan: "Nyeri dada sebelah kiri, sesak napas ringan",
    tanggalKunjungan: ISODate("2025-01-09T00:00:00.000Z"),
    dokter: "Dr. Linda Kartika, Sp.JP",
    poli: "Poli Jantung"
  },
  {
    namaPasien: "Dewi Lestari",
    umur: 6,
    keluhan: "Demam, pilek, batuk, tidak nafsu makan",
    tanggalKunjungan: ISODate("2025-01-07T00:00:00.000Z"),
    dokter: "Dr. Siti Nurhaliza, Sp.A",
    poli: "Poli Anak"
  },
  {
    namaPasien: "Rudi Hermawan",
    umur: 52,
    keluhan: "Gatal-gatal di kulit, muncul bintik merah",
    tanggalKunjungan: ISODate("2025-01-06T00:00:00.000Z"),
    dokter: "Dr. Dewi Anggraini, Sp.KK",
    poli: "Poli Kulit"
  },
  {
    namaPasien: "Maya Sari",
    umur: 30,
    keluhan: "Mata merah, berair, dan perih",
    tanggalKunjungan: ISODate("2025-01-08T00:00:00.000Z"),
    dokter: "Dr. Maya Sari, Sp.M",
    poli: "Poli Mata"
  },
  {
    namaPasien: "Linda Kartika",
    umur: 25,
    keluhan: "Sakit gigi berlubang, bengkak pada gusi",
    tanggalKunjungan: ISODate("2025-01-09T00:00:00.000Z"),
    dokter: "Dr. Ahmad Wijaya, Sp.PD",
    poli: "Poli Gigi"
  },
  {
    namaPasien: "Ahmad Fauzi",
    umur: 38,
    keluhan: "Telinga berdenging, pendengaran berkurang",
    tanggalKunjungan: ISODate("2025-01-05T00:00:00.000Z"),
    dokter: "Dr. Andi Prasetyo, Sp.THT",
    poli: "Poli THT"
  }
])

// 6. Buat index untuk performa search yang lebih baik
db.kunjungan.createIndex({ "namaPasien": "text", "keluhan": "text", "dokter": "text" })

// 7. Verifikasi data yang telah diinsert
print("=== DATA USERS ===")
db.users.find().pretty()

print("\n=== DATA KUNJUNGAN ===")
db.kunjungan.find().pretty()

// 8. Tampilkan jumlah dokumen
print("\n=== STATISTIK ===")
print("Total Users: " + db.users.countDocuments())
print("Total Kunjungan: " + db.kunjungan.countDocuments())

print("\n✅ Database setup completed successfully!")
print("Database: klinik_sejahtera")
print("Collections: users, kunjungan")
