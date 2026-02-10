# 🧠 LearnFlow AI

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)
![Stack](https://img.shields.io/badge/stack-React%20%7C%20FastAPI%20%7C%20Gemini-purple.svg)

**LearnFlow AI** is an intelligent platform designed to help developers learn faster, code smarter, and track their growth. By integrating advanced AI assistance directly into the learning workflow, it transforms how technical skills are acquired and applied.

---

## 🎯 Problem Statement Alignment

This project is built to directly address the challenge: *"Build an AI-powered solution that helps people learn faster, work smarter, or become more productive."*

| Key Requirement | LearnFlow Implementation |
| :--- | :--- |
| **Learning Assistant** | **AI Chat**: A context-aware tutor that explains concepts, debugs code, and guides learning paths. |
| **Productivity Tools** | **Code Docs Generator**: Instantly transforms raw code into comprehensive, readable documentation. |
| **Knowledge System** | **Knowledge Base**: A structured system to organize snippets, notes, and learning resources. |
| **Clarity & Focus** | **Dashboard & Analytics**: Visual tracking of streaks, levels, and learning habits. |

---

## ✨ Key Features

### 🤖 AI Learning Assistant
- **Context-Aware Chat**: specialized prompting for technical explanations.
- **Smart Code Blocks**: Syntax highlighting with copy-paste utility.
- **Security**: Chat history is strictly isolated per user session.

### 📝 Code Documentation Protocol
- **Instant Docs**: Paste any code snippet and get professional documentation.
- **Structured Output**: Generates overview, function breakdown, and usage examples.

### 📚 Knowledge Base
- **Collection Management**: Organize notes into themed collections (e.g., "Python", "React").
- **Markdown Support**: Full rich-text editing for technical notes.
- **Searchable Library**: Quickly retrieve saved snippets.

### 📊 Gamified Dashboard
- **Progress Tracking**: Daily streaks, XP, and level progression.
- **Activity Log**: Visual timeline of your learning actions.
- **Recommendations**: AI-curated learning tracks based on your profile.

### 🛡️ Secure Account Management
- **User Settings**: Change password and manage profile details.
- **Data Privacy**: "Danger Zone" allowing permanent account deletion.
- **Help Center**: Comprehensive FAQ and support resources.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite) + TypeScript
- **Styling**: TailwindCSS + Custom CSS Variables (Themes)
- **State Management**: React Context API
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Framework**: FastAPI (Python)
- **Database**: SQLite (SQLAlchemy ORM)
- **AI Model**: Google Gemini 2.0 Flash
- **Authentication**: JWT (OAuth2 Password Bearer)
- **Validation**: Pydantic v2

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Google Gemini API Key

### 1. Clone the Repository
```bash
git clone https://github.com/codinggujarat/learnflow-ai.git
cd learnflow-ai
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
```

**Environment Variables (`backend/.env`):**
```env
GEMINI_API_KEY=your_gemini_api_key_here
SECRET_KEY=your_jwt_secret_key_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Run the server:
```bash
python -m uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

**Environment Variables (`frontend/.env`):**
```env
VITE_API_URL=http://localhost:8000
```

Run the development server:
```bash
npm run dev
```

---

## 📖 Usage Guide

1.  **Sign Up**: Create a new account to initialize your profile.
2.  **Dashboard**: Check your daily streak and recommended tracks.
3.  **Learn**: Go to "Learning Assistant" to ask questions or get code help.
4.  **Code Tools**: Use the "Code Docs" page to document your projects.
5.  **Library**: Save useful findings to your "Knowledge Base".

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
