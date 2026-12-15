# docs

Folder ini berisi dokumentasi teknis KAPASITAS™ untuk laporan: diagram arsitektur, ERD, dan flowchart proses penyewaan. 

## Daftar dokumen

| Gambar | Isi | File |
|---|---|---|
| 3.1 | Arsitektur sistem: frontend Vue di Vercel, backend Express, database PostgreSQL (Neon) | `gambar-3-1-arsitektur.png` |
| 3.2 | ERD: 8 tabel beserta kunci dan relasinya | `gambar-3-2-erd.png` |
| 3.3 | Flowchart proses penyewaan dan status booking | `gambar-3-3-flowchart-penyewaan.png` |

## Pratinjau

![Arsitektur sistem](gambar-3-1-arsitektur.png)

![ERD](gambar-3-2-erd.png)

![Flowchart penyewaan](gambar-3-3-flowchart-penyewaan.png)

## File sumber

Setiap gambar tersedia dalam format SVG (vektor, tajam saat diperbesar) dan dibuat dari file sumber Graphviz:

- `arsitektur.dot` untuk Gambar 3.1
- `erd.dot` untuk Gambar 3.2
- `alur.dot` untuk Gambar 3.3

Untuk merender ulang setelah mengedit file `.dot` (butuh Graphviz terpasang):

```bash
dot -Tpng -Gdpi=140 erd.dot -o gambar-3-2-erd.png
dot -Tsvg erd.dot -o gambar-3-2-erd.svg
```
## Sumber data diagram

Diagram disusun dari kode dan skema yang ada di repositori ini:

- Skema tabel: `database/migrations/001_init.sql` dan `003_komisi_dampak_softdelete.sql`
- Aturan booking, status, dan pembatalan: `src/services/bookings.js`
- Daftar endpoint: `src/routes/`

Jika skema atau alur booking berubah, perbarui file `.dot` dan render ulang gambarnya.
