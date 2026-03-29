# KOGRAPH Status Web

Web status KOGRAPH dengan:

- halaman publik untuk status terbaru
- login admin tersembunyi
- dashboard admin protected
- Supabase Auth + Supabase Database
- dark/light theme dengan LordIcon
- mobile first dan responsive

## Route

- `/` halaman publik
- `/auth/admin-access` login admin tersembunyi
- `/admin` dashboard admin

## Environment

Salin `.env.example` menjadi `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## SQL

Jalankan file `supabase-schema.sql` di Supabase SQL Editor.

Setelah itu:

1. buat akun admin di Supabase Authentication
2. salin UUID user admin
3. insert ke `public.admin_users`

Contoh:

```sql
insert into public.admin_users (id, email, role, is_active)
values ('UUID_ADMIN', 'admin@kograph.id', 'super_admin', true);
```

## Jalankan lokal

```bash
npm install
npm run dev
```

## Catatan penting

- tidak ada register dari web
- akses admin dikontrol oleh `public.admin_users`
- data publik hanya membaca `is_published = true`
- route admin tetap perlu disembunyikan dari publik di level UI, tapi keamanan utama tetap ada di Auth + RLS
