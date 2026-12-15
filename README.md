# Patient Admission Management System

A full-stack web application that helps hospital staff manage patient admission records efficiently.

## Features

- Add new patient records
- View all admitted patients
- Edit patient information
- Delete patient records with confirmation
- Mark patients as discharged
- Search patients by name
- Filter by ward, department and doctor
- Form validation
- Responsive user interface
- Persistent data storage using SQLite

## Technologies Used

**Frontend**
- React.js
- JavaScript
- CSS
- Axios
- Lucide React

**Backend**
- Python
- Django
- Django REST Framework
- SQLite

## Project Structure

```text
patient-admission-management/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── config/
│   ├── patients/
│   └── manage.py
└── README.md
```

## Run Locally

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

Backend URL: http://127.0.0.1:8000/

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/

## API Endpoint

`GET /api/patients/`

`POST /api/patients/`

`PUT /api/patients/{id}/`

`DELETE /api/patients/{id}/`

`PATCH /api/patients/{id}/discharge/`

## Developer

Mallappa S Madhalli

## GitHub Repository

https://github.com/Mallappa1234/patient-admission-management
