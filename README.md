# Uptime Bekçisi

## 🇹🇷 Türkçe
Sitelerini ve API'lerini izler, çökünce Discord'a haber verir, durum sayfası gösterir. TypeScript + Node.js, sıfır bağımlılık.

**Özellikler:** düzenli kontrol, arka arkaya 2 hatada uyarı (yanlış alarmı azaltır), geri gelince bildirim, ortalama yanıt süresi, testler.

**Kurulum** (Node.js 22.18+):
```bash
cp sites.example.json sites.json   # sitelerini yaz
npm start                          # http://localhost:3000
npm test
```
**Sınırlar:** geçmiş bellekte tutulur, yeniden başlatınca silinir.

## 🇬🇧 English
Monitors your websites and APIs, alerts Discord when they go down, and serves a status page. TypeScript + Node.js, zero dependencies.

**Features:** periodic checks, alert after 2 consecutive failures (fewer false alarms), recovery notice, average response time, tests.

**Setup** (Node.js 22.18+):
```bash
cp sites.example.json sites.json   # add your sites
npm start                          # http://localhost:3000
npm test
```
**Limits:** history is kept in memory and resets on restart.

## Ayarlar / Configuration
| Değişken / Variable | Varsayılan / Default | Açıklama / Description |
|---|---|---|
| `SITES_FILE` | `sites.json` | Site listesi / Site list |
| `INTERVAL_SECONDS` | `60` (min 10) | Kontrol aralığı / Check interval |
| `DISCORD_WEBHOOK_URL` | - | Bildirim adresi (gizli tut) / Alert webhook (keep secret) |
| `PORT` | `3000` | Durum sayfası portu / Status page port |

## Author / Geliştirici
- GitHub: [@cankulyas](https://github.com/cankulyas)
- Discord: @cankulyas
