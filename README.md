# Rencana — To-Do List

Aplikasi To-Do List sederhana menggunakan React dan Vite.

## Menjalankan aplikasi

Pastikan Node.js sudah terpasang, lalu jalankan perintah berikut di folder project:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di browser. Untuk membuat build produksi,
jalankan `npm run build`.

## Struktur komponen

- `src/App.jsx` menyimpan state tugas, menghitung jumlah tugas, dan menerapkan filter.
- `src/TodoForm.jsx` memvalidasi serta mengirim tugas baru.
- `src/TodoList.jsx` menampilkan daftar atau pesan saat daftar kosong.
- `src/TodoItem.jsx` menampilkan tugas, checkbox selesai, dan tombol hapus.
