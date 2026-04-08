# 🏥 Hospital E-Channeling Web Application

A full-stack web application designed to simplify hospital appointment booking (e-channeling). Patients can easily find doctors, book appointments, and manage their channels, while administrators can manage doctors, patients, and appointments efficiently.

---

## 🚀 Features

### 👤 Patient Portal

* User registration & login (JWT authentication)
* Search doctors by name or specialization
* View doctor details & availability
* Book appointments (e-channeling)
* View upcoming & past appointments
* Cancel appointments
* Manage profile

### 🛠️ Admin Panel

* Secure admin login
* Dashboard with system statistics
* Manage doctors (Add / Edit / Delete)
* Manage appointments (Approve / Reject / Update)
* View registered patients

---

## 🧑‍💻 Tech Stack

### Frontend

* React.js
* Tailwind CSS
* React Router
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

### Authentication

* JSON Web Tokens (JWT)

---

## 📁 Project Structure

```
hospital-echanneling/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/hospital-echanneling.git
cd hospital-echanneling
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```
npm start
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### Doctors

* GET `/api/doctors`
* POST `/api/doctors`
* PUT `/api/doctors/:id`
* DELETE `/api/doctors/:id`

### Appointments

* POST `/api/appointments`
* GET `/api/appointments`
* PUT `/api/appointments/:id`
* DELETE `/api/appointments/:id`

---

## 🗄️ Database Models

### User

```
name
email
password
role (patient/admin)
```

### Doctor

```
name
specialization
availableSlots
fee
```

### Appointment

```
patientId
doctorId
date
time
status
```

---

## ✨ Future Improvements

* Online payment integration
* Email/SMS notifications
* Doctor rating & reviews
* Mobile app version
* Advanced analytics dashboard

---

## 👨‍💻 Author

Developed by **Navishmitha Gunawardana**
