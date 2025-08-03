# 🌱 GreenFarming - Smart Agriculture Management System

Platform IoT canggih untuk memantau tanaman, melacak hasil panen, dan menghitung pendapatan secara real-time. Solusi smart farming terdepan untuk petani Indonesia.

## ✨ Fitur Utama

- 🌱 **Manajemen Tanaman** - Kelola data tanaman dengan sistem monitoring terintegrasi
- 🌾 **Pencatatan Panen** - Catat hasil panen dengan sensor IoT timbangan otomatis
- 💰 **Analisis Keuangan** - Monitor pendapatan dan profitabilitas usaha pertanian
- 📊 **Laporan Komprehensif** - Dapatkan insight mendalam tentang performa usaha
- 🔄 **Real-time Updates** - Data terintegrasi dan ter-update otomatis
- 📱 **Responsive Design** - Akses dari desktop, tablet, atau smartphone

## 🚀 Teknologi

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Data Management**: localStorage dengan event-driven architecture
- **Real-time**: Custom event system untuk sinkronisasi data
- **UI/UX**: Modern glassmorphism design dengan animasi smooth

## 📦 Instalasi

1. Clone repository:
```bash
git clone https://github.com/yourusername/greenfarming.git
cd greenfarming
```

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser

## 🏗️ Struktur Proyek

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard page
│   ├── tanaman/           # Plants management
│   ├── panen/             # Harvest tracking
│   ├── pendapatan/        # Revenue management
│   ├── laporan/           # Reports & analytics
│   └── demo/              # Demo page
├── components/            # Reusable components
│   ├── Navigation.js      # Main navigation
│   ├── AuthLayout.js      # Auth page layout
│   ├── LoadingSpinner.js  # Loading component
│   └── ...
├── hooks/                 # Custom React hooks
│   └── useFarmingData.js  # Main data hook
└── utils/                 # Utility functions
    └── dataManager.js     # Data management system
```

## 🔄 Sistem Integrasi Data

Aplikasi menggunakan sistem event-driven untuk integrasi data real-time:

1. **DataManager** - Mengelola semua data secara terpusat
2. **Event System** - Mengirim event `farmingDataChanged` setiap ada perubahan
3. **Auto-sync** - Semua komponen otomatis ter-update tanpa refresh

### Alur Data:
```
Tambah Tanaman → Auto-add Expense → Update Reports → Refresh Dashboard
Catat Panen → Auto-add Revenue → Update Analytics → Real-time Notification
```

## 📊 Demo & Testing

1. Buka halaman Demo untuk melihat integrasi real-time
2. Tambah tanaman baru dan lihat perubahan di Laporan
3. Catat panen dan monitor update pendapatan
4. Check Dashboard untuk melihat statistik terbaru

## 🎯 Fitur Real-time

- ✅ Notifikasi perubahan data
- ✅ Auto-refresh components
- ✅ Calculated fields otomatis
- ✅ Event-driven updates
- ✅ Cross-page synchronization

## 🔧 Konfigurasi

### Menambah Field Baru:
1. Update `dataManager.js` - tambah field di default data
2. Update CRUD functions untuk handle field baru
3. Update UI components untuk display field

### Custom Event Listener:
```javascript
useEffect(() => {
  const handleDataChange = () => {
    // Your update logic here
  }
  
  window.addEventListener('farmingDataChanged', handleDataChange)
  
  return () => {
    window.removeEventListener('farmingDataChanged', handleDataChange)
  }
}, [])
```

## 📱 Mobile Support

- Responsive design untuk semua ukuran layar
- Touch-friendly interactions
- Mobile-optimized charts dan tables
- Progressive Web App ready

## 🚀 Production Build

```bash
npm run build
npm start
```

## 📄 Lisensi

MIT License - Lihat file [LICENSE](LICENSE) untuk detail lengkap.

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buat issue atau pull request.

## 📞 Support

Untuk pertanyaan atau dukungan, hubungi:
- Email: support@greenfarming.id
- Website: https://greenfarming.id

---

**GreenFarming** - Revolusi Pertanian Digital Indonesia 🇮🇩