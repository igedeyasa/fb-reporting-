# 📊 FB Reporting System

A comprehensive web application for FB Supervisors to efficiently collect, manage, and analyze reports from field agents.

## ✨ Features

- 🔐 **Secure Login System** - User authentication with JWT
- 📱 **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- 📝 **Report Management** - Create, view, and track reports
- 📊 **Dashboard Analytics** - Real-time statistics and insights
- 🐍 **Python Integration** - Advanced data processing and analysis
- 💾 **Database Ready** - MySQL/PostgreSQL compatible schema
- 📈 **Report Generation** - Export and analyze report data

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Bootstrap 5** - Responsive CSS framework
- **Axios** - HTTP client

### Backend
- **Node.js + Express.js** - API server
- **MySQL/PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Data Processing
- **Python** - Data analysis and report generation
- **Python Shell** - Node.js & Python integration

## 📋 Project Structure

```
fb-reporting/
├── client/                 # React Frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
│
├── server.js              # Express server entry
├── package.json           # Backend dependencies
│
├── scripts/
│   └── data_processor.py  # Python data processing
│
├── database/
│   └── schema.sql         # Database schema
│
├── .env.example           # Environment variables template
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Python 3.7+
- MySQL 5.7+ or PostgreSQL 12+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/igedeyasa/fb-reporting-.git
   cd fb-reporting-
   ```

2. **Setup Backend**
   ```bash
   npm install
   cp .env.example .env
   # Update .env with your database credentials
   ```

3. **Setup Database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

4. **Setup Frontend**
   ```bash
   cd client
   npm install
   cd ..
   ```

5. **Start Development Server**
   ```bash
   # Terminal 1: Backend
   npm run dev
   
   # Terminal 2: Frontend
   npm run client
   ```

6. **Open in Browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Demo Credentials
- **Email:** supervisor@example.com
- **Password:** password123

## 📖 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Reports
- `GET /api/reports` - Get all reports
- `POST /api/reports` - Create new report
- `GET /api/reports/:id` - Get specific report
- `PUT /api/reports/:id` - Update report
- `DELETE /api/reports/:id` - Delete report

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- SQL injection prevention
- CORS configuration
- Environment variable protection
- Input validation and sanitization

## 📱 Responsive Design

Fully responsive for:
- 📱 Mobile phones (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)

## 🤝 Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Open a Pull Request

## 📄 License

ISC License

---

**Made with ❤️ by igedeyasa**