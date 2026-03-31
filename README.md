# 🚀 AI Resume Builder & Interview Analyzer (Frontend)

A modern React-based frontend for an AI-powered platform that analyzes resumes, matches them with job descriptions, and generates interview insights.

---

## 📌 Features

* 🔐 **Authentication**

  * User Registration & Login
  * Cookie-based session handling

* 📄 **Resume Upload**

  * Upload resume (PDF)
  * Add job description & self-description

* 🤖 **AI Interview Report**

  * Generates match score
  * Provides analysis & suggestions

* 📊 **Dashboard**

  * View all generated reports
  * Navigate to detailed report view

* 🔒 **Protected Routes**

  * Only authenticated users can access dashboard

---

## 🛠 Tech Stack

* **React 19**
* **React Router**
* **Axios**
* **SCSS (Sass)**
* **Context API (State Management)**
* **Vite**

---

## 📁 Project Structure

```
src/
├── main.jsx
├── App.jsx
├── app.routes.jsx
├── style.scss

├── features/
│   ├── auth/
│   │   ├── auth.context.jsx
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── components/
│   │   └── pages/
│   │
│   ├── interview/
│   │   ├── interview.context.jsx
│   │   ├── services/
│   │   ├── pages/
│   │   └── style/
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd frontend
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Environment Variables

Create a `.env` file in root:

```
VITE_API_URL=http://localhost:4040/api
```

---

### 4. Run Development Server

```bash
npm run dev
```

App will run on:
👉 http://localhost:5173

---

## 🔗 API Integration

Backend runs on:

```
http://localhost:4040/api
```

### Key Endpoints:

* `POST /auth/register`

* `POST /auth/login`

* `GET /auth/user`

* `GET /auth/logout`

* `POST /interview/generate-report`

* `GET /interview/reports`

* `GET /interview/report/:id`

* `GET /interview/resume/:id`

---

## 🔐 Authentication Flow

1. User logs in → backend sets **HTTP-only cookie**
2. Frontend calls `/auth/user` → fetches user data
3. Protected routes check authentication
4. Session persists via cookies

---

## 🎨 Styling

* Global styles → `style.scss`
* Auth pages → `auth.form.scss`
* Home page → `home.scss`
* Interview page → `interview.scss`

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🚀 Future Improvements

* 📊 Interview score visualization (charts)
* 📄 Resume PDF preview & download
* 🔔 Toast notifications
* ⚡ Loading skeletons
* 🎯 ATS keyword highlighting
* 🎨 Advanced UI (Tailwind / Material UI)

---

## 👨‍💻 Author

**Sumit Raj**
Full Stack Developer (MERN)

---

## ⭐ Contribution

Feel free to fork, improve, and contribute!

---
