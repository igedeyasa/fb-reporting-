# 🚀 FB Reporting System - Setup Guide

Panduan lengkap untuk setup dan menjalankan aplikasi FB Reporting System.

## 📋 Prasyarat (Prerequisites)

Pastikan Anda sudah install:
- **Node.js** v14+ ([Download](https://nodejs.org/))
- **Python** 3.7+ ([Download](https://www.python.org/))
- **MySQL** 5.7+ atau **PostgreSQL** 12+ ([Download MySQL](https://dev.mysql.com/downloads/))
- **Git** ([Download](https://git-scm.com/))
- **Visual Studio Code** (Sudah Anda punya)

## 🔧 Langkah-Langkah Setup

### 1️⃣ Clone Repository ke Lokal

```bash
git clone https://github.com/igedeyasa/fb-reporting-.git
cd fb-reporting-
```

### 2️⃣ Setup Backend (Node.js + Express)

#### a. Install Dependencies
```bash
npm install
```

#### b. Setup Environment Variables
```bash
cp .env.example .env
# Edit .env dengan informasi database Anda
```

#### c. Setup Database MySQL

**Option 1: MySQL Command Line**
```bash
mysql -u root -p < database/schema.sql
```

### 3️⃣ Setup Frontend (React)

```bash
cd client
npm install
cd ..
```

### 4️⃣ Jalankan Aplikasi

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

### 5️⃣ Test Login

Gunakan kredensial demo:
- **Email:** supervisor@example.com
- **Password:** password123

## 🐳 Setup dengan Docker (Optional)

```bash
docker-compose up -d
```

## ✅ Setup Checklist

- [ ] Node.js installed
- [ ] Python installed
- [ ] MySQL installed & running
- [ ] Repository cloned
- [ ] npm install (root)
- [ ] npm install (client)
- [ ] .env file created
- [ ] Database schema imported
- [ ] Backend running (npm run dev)
- [ ] Frontend running (npm run client)
- [ ] Login works
- [ ] Dashboard loads
- [ ] Can create report
- [ ] Mobile responsive

---

**Happy coding! 🚀**