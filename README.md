# Equipment Maintenance & Asset Monitoring System

A full-stack Equipment Maintenance & Asset Monitoring System developed as an industrial asset management solution. The application enables users to register equipment, monitor operational status, manage maintenance schedules, and generate maintenance reports through a clean and responsive dashboard.

---

## Features

- Add new equipment
- View all registered equipment
- Edit equipment information
- Delete equipment
- Search equipment by ID, name, or location
- Equipment status tracking
    - Operational
    - Maintenance Due
    - Under Repair
- Maintenance dashboard
- Reports page
- Responsive modern UI
- REST API using FastAPI
- SQLite database

---

## Tech Stack

### Frontend

- React.js
- Vite
- Axios
- CSS

### Backend

- FastAPI
- SQLAlchemy ORM
- SQLite
- Uvicorn

---

## Project Structure

```
Equipment-Maintenance-Asset-Monitoring-System
│
├── backend
│   ├── main.py
│   ├── crud.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── requirements.txt
│   └── asset_monitoring.db
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/Equipment-Maintenance-Asset-Monitoring-System.git

cd Equipment-Maintenance-Asset-Monitoring-System
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /equipment | Get all equipment |
| GET | /equipment/{id} | Get equipment by ID |
| POST | /equipment | Add equipment |
| PUT | /equipment/{id} | Update equipment |
| DELETE | /equipment/{id} | Delete equipment |

---

## Screens

- Dashboard
- Equipment List
- Add Equipment
- Maintenance
- Reports

---

## Sample Equipment Status

- Operational
- Maintenance Due
- Under Repair

---

## Future Improvements

- User Authentication
- Email maintenance reminders
- Equipment image upload
- Maintenance history logs
- PDF report generation
- Charts and analytics dashboard
- PostgreSQL/MySQL support
- Role-based access control

---

## Author

**Mimansha Chauhan**

B.Tech Computer Engineering

Graphic Era Hill University

GitHub: https://github.com/Mimansha1909
