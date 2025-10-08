# Sylabot – AI-Powered Student Evaluation Platform

Sylabot is a full-stack web application that allows teachers to create courses, upload materials, and evaluate student responses using AI. Students can access course materials and submit answers, while teachers can manage courses, add questions, and get automated feedback.

---

## Features

- Teacher dashboard with course management
- Student dashboard for accessing courses and submitting answers
- AI-powered answer evaluation based on uploaded course content
- PDF course uploads with automatic file handling
- Role-based access control (Teacher vs Student)
- Questions management (add, view, limit to 6 per course)
- Modern UI with React + Tailwind CSS
- Persistent state management using Redux + redux-persist

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, Redux Toolkit  
- **Backend:** Node.js, Express.js, Sequelize ORM  
- **Database:** MySQL / PostgreSQL  
- **Authentication:** JWT, cookies  
- **File Handling:** Multer for PDF uploads  
- **AI Integration:** GPT API (or similar AI evaluation service)

---

## Installation

1. Clone the repository:
```
git clone https://github.com/Ridmi-create/Syllabot.git
```

2. Install backend dependencies:
```bash
cd syllabot-backend
npm install
```

3. Install frontend dependencies:
```bash
cd syllabot-frontend
npm install
```

4. Start local MySQL server
- Open XAMPP (or any MySQL server)
- Start MySQL module
- Create a database called syllabot
```sql
CREATE DATABASE syllabot;
```

5. In backend/, create .env based on .env.example and set your DB credentials.

6. Run backend:
```bash
npm run dev
```

7. Run frontend:
```bash
npm run dev
```

8. Access the app:
- Open browser: http://localhost:5173 (or your frontend URL)
- First, register a teacher or student account via the registration form
- Then log in to access dashboards

