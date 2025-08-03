 # 🔄 Panduan Integrasi Data Real-time

## 📋 Ringkasan Sistem

Sistem ini telah dibangun dengan integrasi data real-time yang memungkinkan perubahan di halaman **Tanaman**, **Panen**, dan **Pendapatan** untuk secara otomatis mempengaruhi **Laporan** dan **Grafik** tanpa perlu refresh halaman.

## 🏗️ Arsitektur Sistem

### 1. **Data Manager (`src/utils/dataManager.js`)**
- **Fungsi**: Mengelola semua data aplikasi secara terpusat
- **Storage**: Menggunakan localStorage untuk persistensi data
- **Event System**: Mengirim event `farmingDataChanged` setiap ada perubahan data

### 2. **Custom Hook (`src/hooks/useFarmingData.js`)**
- **Fungsi**: Menyediakan interface yang mudah untuk CRUD operations
- **Real-time**: Otomatis mendengarkan perubahan data
- **Error Handling**: Menangani error dengan baik

### 3. **Event-Driven Updates**
- **Event**: `farmingDataChanged`
- **Trigger**: Setiap operasi CREATE, UPDATE, DELETE
- **Listener**: Semua komponen yang membutuhkan data terbaru

## 🔗 Alur Integrasi Data

### **Tanaman → Laporan**
```
1. User menambah tanaman baru dengan biaya Rp 2,000,000
2. DataManager.addPlant() dipanggil
3. Otomatis menambah expense untuk biaya tanaman
4. Event 'farmingDataChanged' di-trigger
5. Halaman Laporan mendengar event dan reload data
6. Grafik pengeluaran dan profit margin ter-update
7. Dashboard stats ter-update
```

### **Panen → Pendapatan → Laporan**
```
1. User mencatat panen 1000 Kg dengan harga Rp 8,000/Kg
2. DataManager.addHarvest() dipanggil
3. Otomatis menambah revenue Rp 8,000,000
4. Event 'farmingDataChanged' di-trigger
5. Halaman Pendapatan menampilkan revenue baru
6. Halaman Laporan update grafik pendapatan
7. Dashboard menampilkan total panen terbaru
```

### **Pendapatan Manual → Laporan**
```
1. User menambah pendapatan manual (subsidi, dll)
2. DataManager.addRevenue() dipanggil
3. Event 'farmingDataChanged' di-trigger
4. Laporan update total pendapatan
5. Grafik profit margin berubah
6. Dashboard stats ter-update
```

## 📊 Komponen yang Terintegrasi

### **Dashboard (`src/app/dashboard/page.js`)**
- ✅ Stats cards menggunakan data real-time
- ✅ Recent activities dari data terbaru
- ✅ Auto-update saat ada perubahan data

### **Laporan (`src/app/laporan/page.js`)**
- ✅ Grafik trend pendapatan real-time
- ✅ Donut chart profit analysis
- ✅ Monthly data calculation
- ✅ Crop performance metrics

### **Tanaman (`src/app/tanaman/page.js`)**
- ✅ CRUD operations terintegrasi
- ✅ Auto-add expense saat tambah tanaman
- ✅ Update laporan saat edit/delete

### **Panen (`src/app/panen/page.js`)**
- ✅ Auto-generate revenue dari panen
- ✅ Link ke data tanaman
- ✅ Update dashboard dan laporan

### **Pendapatan (`src/app/pendapatan/page.js`)**
- ✅ Manual revenue/expense entry
- ✅ Integration dengan harvest data
- ✅ Real-time report updates

## 🎯 Fitur Real-time

### **1. Notifikasi Perubahan Data**
- Komponen `DataChangeNotification` menampilkan notifikasi
- Muncul setiap ada perubahan data
- Auto-hide setelah 5 detik

### **2. Auto-refresh Components**
- Semua komponen mendengarkan event `farmingDataChanged`
- Data ter-update tanpa refresh halaman
- Loading states untuk UX yang baik

### **3. Calculated Fields**
- Total revenue otomatis dari sum semua pendapatan
- Net profit = Total revenue - Total expense
- Efficiency percentage calculation
- Monthly breakdown otomatis

## 🧪 Demo & Testing

### **Halaman Demo (`src/app/demo/page.js`)**
- Demonstrasi integrasi data real-time
- Step-by-step simulation
- Visual progress indicator
- Real-time stats update

### **Cara Test Integrasi:**

1. **Buka halaman Laporan** - Catat angka saat ini
2. **Tambah tanaman baru** dengan biaya
3. **Lihat notifikasi** muncul
4. **Kembali ke Laporan** - Grafik pengeluaran naik
5. **Catat panen** dari tanaman tersebut
6. **Lihat Laporan** - Grafik pendapatan naik
7. **Check Dashboard** - Stats ter-update

## 📈 Kalkulasi Otomatis

### **Revenue Calculation**
```javascript
// Dari panen
totalValue = amount * pricePerKg

// Dari pendapatan manual
totalRevenue = sum(allRevenues)
```

### **Expense Calculation**
```javascript
// Dari biaya tanaman
plantCost = cost (saat tambah tanaman)

// Dari pengeluaran manual
totalExpense = sum(allExpenses)
```

### **Profit Calculation**
```javascript
netProfit = totalRevenue - totalExpense
efficiency = (netProfit / totalRevenue) * 100
ROI = (netProfit / totalExpense) * 100
```

### **Monthly Data**
```javascript
// Group by month
monthlyRevenue = revenues.filter(byMonth).sum()
monthlyExpense = expenses.filter(byMonth).sum()
monthlyProfit = monthlyRevenue - monthlyExpense
```

## 🔧 Konfigurasi & Customization

### **Menambah Field Baru**
1. Update `dataManager.js` - tambah field di default data
2. Update CRUD functions untuk handle field baru
3. Update UI components untuk display field
4. Update calculation functions jika diperlukan

### **Menambah Event Listener Baru**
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

### **Custom Calculations**
```javascript
// Tambah di dataManager.calculateReportData()
const customMetric = calculateCustomMetric(data)
return {
  ...existingData,
  customMetric
}
```

## 🚀 Performance Optimizations

### **1. Event Debouncing**
- Events di-debounce untuk menghindari spam updates
- Batch updates untuk multiple changes

### **2. Selective Updates**
- Hanya komponen yang perlu di-update yang mendengarkan events
- Conditional rendering berdasarkan data changes

### **3. Data Caching**
- localStorage untuk persistensi
- In-memory caching untuk performa
- Lazy loading untuk data besar

## 🔒 Data Integrity

### **1. Validation**
- Input validation di semua forms
- Data type checking
- Required field validation

### **2. Error Handling**
- Try-catch blocks di semua operations
- User-friendly error messages
- Fallback data untuk error states

### **3. Data Consistency**
- Referential integrity antara tanaman-panen-pendapatan
- Cascade delete untuk related data
- Transaction-like operations

## 📱 Mobile Responsiveness

- Semua komponen responsive
- Touch-friendly interactions
- Mobile-optimized charts
- Swipe gestures untuk navigation

## 🎨 UI/UX Enhancements

### **Visual Feedback**
- Loading states saat data update
- Success/error notifications
- Smooth animations dan transitions
- Real-time progress indicators

### **Interactive Elements**
- Hover effects pada charts
- Click-to-drill-down functionality
- Sortable tables
- Filterable data views

---

## 🎯 Kesimpulan

Sistem integrasi data real-time ini memberikan pengalaman yang seamless dimana:

1. **Setiap perubahan data langsung terlihat** di semua halaman terkait
2. **Grafik dan laporan ter-update otomatis** tanpa refresh
3. **Notifikasi real-time** memberikan feedback kepada user
4. **Data consistency** terjaga di seluruh aplikasi
5. **Performance optimal** dengan event-driven architecture

Sistem ini siap untuk production dan dapat di-scale untuk kebutuhan yang lebih besar! 🚀