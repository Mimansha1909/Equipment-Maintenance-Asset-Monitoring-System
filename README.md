# Equipment Maintenance & Asset Monitoring System

A full-stack web application built using **React (Vite) for frontend** and **FastAPI/Flask-style Python backend (structured with models, schemas, CRUD, and database layer)** to manage and monitor equipment maintenance and asset status efficiently.

The system uses a **SQLite database (asset_monitoring.db)** for persistent storage.

---

## 🚀 Project Overview

This system is designed to digitize equipment and asset tracking in organizations by providing:

- Centralized asset management
- Maintenance tracking
- Structured database storage
- Clean and interactive UI
- API-based communication between frontend and backend

---

## 🏗️ Architecture

Frontend (React + Vite)
        ↓
REST API Calls
        ↓
Backend (Python)
        ↓
SQLite Database (asset_monitoring.db)

---

## ✨ Features

- Add new equipment/asset records  
- View all assets in dashboard format  
- Update asset status (Active / Under Maintenance / Faulty)  
- Maintain structured maintenance records  
- CRUD operations for assets  
- API-based communication between frontend & backend  
- Responsive React UI  

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- JavaScript (ES6+)
- HTML
- CSS

### Backend
- Python
- CRUD layer (crud.py)
- Pydantic Schemas (schemas.py)
- Database layer (database.py)
- Models (models.py)
- Main API (main.py)

### Database
- SQLite (`asset_monitoring.db`)

---

## 📁 Project Structure
Equipment-Maintenance-Asset-Monitoring-System/
│
├── backend/
│ ├── init.py
│ ├── main.py
│ ├── crud.py
│ ├── models.py
│ ├── schemas.py
│ ├── database.py
│ ├── asset_monitoring.db
│ └── requirements.txt
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ ├── App.css
│ │ ├── index.css
│ │
│ ├── index.html
│ ├── package.json
│ ├── package-lock.json
│ ├── vite.config.js
│ └── .gitignore
│
├── README.md


---

## ⚙️ How to Run the Project

### 1. Clone Repository
bash
git clone https://github.com/Mimansha1909/Equipment-Maintenance-Asset-Monitoring-System.git
cd Equipment-Maintenance-Asset-Monitoring-System
2. Backend Setup
cd backend
pip install -r requirements.txt
python main.py
3. Frontend Setup
cd frontend
npm install
npm run dev
🔄 System Workflow
React frontend loads UI
User performs CRUD operations
API requests sent to backend
Backend processes logic via CRUD layer
Data stored/retrieved from SQLite database
UI updates dynamically
🔮 Future Improvements
Authentication (Admin / Technician roles)
Role-based access control
Migration from SQLite to PostgreSQL/MySQL
Real-time updates
Deployment (Vercel + Render / AWS)
Analytics dashboard for maintenance trends
👨‍💻 Author

Mimansha Chauhan
GitHub: https://github.com/Mimansha1909

📜 License

This project is for educational and internship purposes only.
