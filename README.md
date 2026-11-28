# Ağ Təbəssüm — diş klinikası saytı (Vite + React + Tailwind CSS v4)

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hazır sayt dist/ qovluğunda
```

- Məlumatlar (telefon, ünvan, qiymətlər, həkimlər, rəylər, suallar): `src/data.js`
- Rənglər (açıq/tünd rejim): `src/styles.css` → `:root` dəyişənləri. Tailwind-də `bg-brand`, `text-muted`, `border-line` kimi istifadə olunur.
- Şriftlər və animasiyalar: eyni faylda `@theme` bloku (`font-display`, `animate-run` və s.)
- Təkrarlanan düymə/bölmə sinifləri: `src/ui.js`
- WhatsApp nömrəsi `CLINIC.phone` sahəsində, `+` olmadan (məsələn `994501234567`)
