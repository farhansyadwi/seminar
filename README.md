# Form Registrasi Seminar Cybersecurity Awareness

Form registrasi yang menarik dan responsif untuk seminar cybersecurity awareness dengan tema biru putih kuning.

## 🎯 Fitur Utama

- **Desain Modern**: Interface yang menarik dengan tema biru putih kuning
- **Responsif**: Tampilan optimal di semua perangkat (desktop, tablet, mobile)
- **Validasi Form**: Validasi input yang komprehensif
- **Discord Integration**: Data langsung dikirim ke Discord webhook
- **User Tracking**: Mendeteksi IP address dan informasi browser user
- **Feedback Visual**: Loading state, success, dan error messages

## 📋 Data yang Dikumpulkan

### Data Peserta:
- Nama Lengkap
- No. HP
- NRP
- Email
- Divisi
- Jabatan

### Data Teknis:
- IP Address
- Browser dan versi
- Platform/OS
- Bahasa browser
- Waktu registrasi lengkap

## 🎨 Tema Desain

- **Warna Utama**: Biru (#3b82f6)
- **Warna Sekunder**: Putih (#ffffff)
- **Warna Aksen**: Kuning (#fbbf24)
- **Font**: Poppins (Google Fonts)
- **Icons**: Font Awesome

## 📅 Detail Acara

- **Nama**: Seminar Cybersecurity Awareness
- **Tanggal**: 30 September 2025
- **Waktu**: 09:00 - 11:30 WIB
- **Tempat**: Online

## 🚀 Cara Menggunakan

1. Buka file `index.html` di browser
2. Isi semua field yang diperlukan
3. Klik tombol "Daftar Sekarang"
4. Data akan otomatis dikirim ke Discord webhook

Catatan: Untuk pengiriman data yang aman tanpa mengekspos webhook, gunakan deploy Netlify (lihat bagian Deploy di bawah). Menjalankan file secara langsung via file:// atau server sederhana tidak akan bisa memanggil endpoint `/api/submit`.

## 🔧 Teknologi yang Digunakan

- **HTML5**: Struktur halaman
- **CSS3**: Styling dan animasi
- **JavaScript**: Logika form dan integrasi API
- **Font Awesome**: Icons
- **Google Fonts**: Typography
- **Discord Webhook API**: Pengiriman data

## 🚀 Deploy ke GitHub + Netlify (Disarankan)

Aplikasi ini menggunakan Netlify Functions sebagai proxy aman ke Discord webhook, sehingga webhook tidak diekspos ke client.

1. Buat repository GitHub dan push project ini
2. Buka [Netlify](https://app.netlify.com/) dan pilih "Add new site" > "Import an existing project"
3. Hubungkan ke repository GitHub Anda
4. Pada pengaturan build:
   - Build command: (kosongkan)
   - Publish directory: `.`
   - Functions directory: `netlify/functions`
5. Pada Site settings > Environment variables, tambahkan:
   - Key: `DISCORD_WEBHOOK_URL`
   - Value: (tempel URL webhook Discord Anda)
6. Deploy situs. Endpoint fungsi akan tersedia di `/.netlify/functions/submit` dan sudah di-redirect ke `/api/submit` sesuai `netlify.toml`.

### Uji Lokal (opsional)

Anda dapat menggunakan Netlify CLI untuk menjalankan fungsi secara lokal:

```bash
npm install -g netlify-cli
netlify dev
```

Kemudian buka URL lokal yang ditampilkan. Endpoint `/api/submit` akan berfungsi melalui fungsi lokal.

## ⚠️ Tentang GitHub Pages

GitHub Pages tidak mendukung serverless functions. Jika Anda hanya ingin hosting statis di GitHub Pages, pengiriman ke Discord webhook dari browser akan gagal karena CORS dan akan mengekspos webhook Anda di sisi client (tidak aman). Karena itu, gunakan Netlify, Vercel, atau Cloudflare Pages (dengan Functions) untuk solusi production.

## 📱 Responsif Design

Form ini telah dioptimalkan untuk berbagai ukuran layar:
- Desktop (> 768px)
- Tablet (768px - 480px)
- Mobile (< 480px)

## 🛡️ Keamanan

- Validasi input di sisi client
- Sanitasi data sebelum dikirim
- HTTPS untuk semua API calls
- No sensitive data stored locally
- Webhook Discord tidak diekspos di client; gunakan environment variable `DISCORD_WEBHOOK_URL` pada platform hosting (Netlify).

## 🎯 Discord Webhook Format

Data yang dikirim ke Discord akan ditampilkan dalam format embed yang rapi dengan informasi:
- Data peserta lengkap
- Informasi teknis (IP, browser, platform)
- Timestamp registrasi
- Thumbnail dan footer yang menarik

## 📝 Validasi Form

- **Nama**: Minimal 2 karakter
- **No. HP**: Format Indonesia (+62/62/0)
- **NRP**: Minimal 3 karakter
- **Email**: Format email valid
- **Divisi**: Minimal 2 karakter
- **Jabatan**: Minimal 2 karakter

## 🎨 Animasi dan Efek

- Hover effects pada tombol dan input
- Loading spinner saat submit
- Smooth transitions
- Focus states yang jelas
- Success/error animations

## 📞 Support

Jika ada masalah atau pertanyaan, silakan hubungi tim developer.

---

**Dibuat dengan ❤️ untuk Seminar Cybersecurity Awareness 2025**
