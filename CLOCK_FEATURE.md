# 🕐 Digital Clock Feature

## Overview

Digital Clock adalah fitur tambahan untuk FB Reporting System yang menampilkan waktu digital dan analog di berbagai time zone di seluruh dunia.

## 🎯 Features

### 1. Digital Clock Display
- Menampilkan waktu digital untuk 12+ time zone berbeda
- Update real-time setiap detik
- Responsive design untuk mobile, tablet, desktop
- Tampilan modern dengan gradient colors

### 2. Analog Clock Display
- Menampilkan jam analog (traditional)
- Jarum jam yang bergerak smooth
- Bisa dipilih multiple time zones
- Responsive dan interaktif

### 3. Custom Selection
- Pilih time zone mana saja yang ingin ditampilkan
- Kombinasi jam digital dan analog
- Simpan preferensi pilihan

## 🌍 Supported Time Zones

### Asia
- Jakarta (WIB) - UTC+7
- Bangkok (ICT) - UTC+7
- Singapore (SGT) - UTC+8
- Hong Kong (HKT) - UTC+8
- Tokyo (JST) - UTC+9
- Dubai (GST) - UTC+4

### Europe
- London (GMT) - UTC+0
- Paris (CET) - UTC+1

### Americas
- New York (EST) - UTC-5
- Los Angeles (PST) - UTC-8
- São Paulo (BRT) - UTC-3

### Oceania
- Sydney (AEDT) - UTC+11

## 📱 Usage

### Access Clock Page
1. Login ke aplikasi
2. Klik menu "🕐 Clock" di navbar
3. Pilih tab yang diinginkan

## 🛠️ Technical Details

### Components
- DigitalClock.js - Digital clock display
- AnalogClock.js - Analog clock display
- ClockPage.js - Main page dengan tabs

## 📦 Dependencies

- React 18.2+
- React Bootstrap 5.3+
- Browser's built-in `Intl.DateTimeFormat` API