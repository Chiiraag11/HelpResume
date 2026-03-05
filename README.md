# HelpResume – AI Powered Resume Builder

## 🚀 Overview
HelpResume is a full-stack AI-powered resume builder that allows users to create, edit, and manage professional resumes through an intuitive dashboard. The platform integrates AI-assisted content generation to help users automatically generate professional summaries and experience bullet points.

The system enables users to quickly build polished, recruiter-friendly resumes while maintaining structured formatting.

---

## ✨ Features

- 🔐 Secure authentication using **Clerk**
- 📄 Dynamic resume builder with multiple editable sections
- 🤖 AI-assisted resume content generation using **Google Gemini API**
- 🧠 Real-time resume preview
- 🎨 Customizable resume themes
- 📂 Dashboard to manage multiple resumes
- ⚡ Server-side CRUD operations for resume data
- 📑 Structured resume sections
- 📊 MongoDB integration for scalable storage
- 🧩 Modular React component architecture

---

## 🧠 AI Integration

The platform integrates **Google Gemini API** to automatically generate:

- Professional summaries
- Experience bullet points
- Resume content suggestions

This reduces manual resume writing effort and helps users generate stronger resume content faster.

---

## 🏗️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Next.js Server Actions
- MongoDB
- Mongoose

### Authentication
- Clerk

### AI Integration
- Google Gemini API

---

## 🗂️ Resume Sections

Users can build resumes with structured sections including:

- Personal Details
- Professional Summary
- Work Experience
- Education
- Skills

---

## 📊 Database Design

The application uses **MongoDB with Mongoose** and includes **4 core data models**:

- Resume
- Experience
- Education
- Skill

These models support efficient server-side CRUD operations for managing resume data.

---

## 🖥️ Project Architecture

```
components/
 ├─ layout
 ├─ forms
 ├─ previews
 ├─ resume-templates

lib/
 ├─ actions
 ├─ context
 ├─ models
 ├─ validations

app/
 ├─ dashboard
 ├─ my-resume
 ├─ auth
```

The project follows a modular component-based architecture for scalability and maintainability.

---



## 🔑 Environment Variables

Create a `.env` file in the root directory:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
MONGODB_URL=your_mongodb_connection
GEMINI_API_KEY=your_gemini_key
```

---


## 👨‍💻 Author

**Chirag Prasad**

