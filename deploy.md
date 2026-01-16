# 🚀 Production Deployment Guide

## 📋 Checklist

### ✅ Güvenlik Önlemleri Tamamlandı
- [x] **HTTPS**: SSL sertifikaları hazır
- [x] **Security Headers**: Helmet.js ile aktif
- [x] **CORS**: Origin kontrolü yapılıyor
- [x] **Rate Limiting**: API koruması mevcut
- [x] **Input Validation**: XSS ve injection koruması

## 🔒 SSL/TLS Kurulumu

### Development (Yerel)
```bash
# Self-signed sertifikalar oluşturuldu
openssl req -x509 -newkey rsa:4096 -keyout certs/key.pem -out certs/cert.pem -days 365 -nodes

# HTTPS'de çalıştır
npm run dev  # https://localhost:5174
```

### Production (Gerçek SSL)

#### Seçenek 1: Let's Encrypt (Ücretsiz)
```bash
# Certbot kurulumu
sudo apt install certbot

# SSL sertifikası al
sudo certbot certonly --standalone -d minikauppa.com

# Nginx yapılandırması
sudo nano /etc/nginx/sites-available/minikauppa
```

#### Seçenek 2: Cloudflare (Kolay)
1. Domain'i Cloudflare'e ekle
2. SSL/TLS → Full (Strict) seç
3. Always Use HTTPS aktifleştir

## 🛡️ Güvenlik Headers

Backend'de zaten aktif olan headers:
```javascript
// Helmet.js ile
- Content Security Policy
- X-XSS-Protection
- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy
- Strict-Transport-Security (HSTS)
```

## 🌐 Production Environment Variables

```env
NODE_ENV=production
PORT=5174
CLIENT_URL=https://minikauppa.fi
DB_SSL=true
JWT_SECRET=çok_güvenli_64_karakter_anahtar
```

## 📦 Build ve Deploy

### Frontend Build
```bash
npm run build
# dist/ klasörü nginx'e servis et
```

### Backend Deploy
```bash
# PM2 ile çalıştır
npm install -g pm2
pm2 start src/server.js --name minikauppa-api
pm2 startup
pm2 save
```

## 🔍 Security Test

```bash
# SSL test
curl -I https://minikauppa.fi

# Security headers test
curl -I https://minikauppa.com/api/v1/health

# Rate limiting test
for i in {1..10}; do curl https://minikauppa.com/api/v1/products; done
```

## 📈 Monitoring

- **Uptime**: PM2 monitoring
- **SSL**: SSL certificate expiry alerts
- **Security**: Log analysis
- **Performance**: API response times