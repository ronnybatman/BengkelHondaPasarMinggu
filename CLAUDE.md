# AHASS Honda Pasar Minggu — Sistem Manajemen Bengkel

Aplikasi manajemen bengkel resmi Honda (AHASS) Pasar Minggu, Jakarta Selatan.

## Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL) — project ID: `awylsehvplrcumduygta`
- **Hosting**: Netlify

## Struktur Modul
| Modul | Route | Deskripsi |
|-------|-------|-----------|
| Dashboard | `/` | Overview harian, antrian SPK, invoice terbaru |
| Pelanggan | `/pelanggan` | CRUD data pelanggan |
| Kendaraan | `/kendaraan` | CRUD data kendaraan (linked ke pelanggan) |
| SPK | `/spk` | Surat Perintah Kerja — antrian & tracking servis |
| Spare Parts | `/spare-parts` | Inventaris suku cadang + alert stok menipis |
| Mekanik | `/mekanik` | Data teknisi aktif & performa |
| Invoice | `/invoice` | Tagihan & pembayaran |
| Laporan | `/laporan` | Grafik pendapatan, top mekanik, top part |

## Database Tables (Supabase)
`pelanggan` → `kendaraan` → `spk` → `spk_item`
`spare_part` ← `spk_item`
`mekanik` ← `spk`
`spk` → `invoice`

## Development
```bash
cd "bengkel App/bengkel-app"
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Environment Variables
```
NEXT_PUBLIC_SUPABASE_URL=https://awylsehvplrcumduygta.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
```

## Deploy
- Auto-deploy via Netlify dari branch `claude/honda-workshop-management-APzpL`
- Config: `bengkel App/bengkel-app/netlify.toml`
