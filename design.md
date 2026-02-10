# Design Document
**Project Name:** LearnFlow AI
**Version:** 1.0
**Date:** 2026-02-10

## 1. System Architecture

### 1.1 Overview
LearnFlow AI follows a classic client-server architecture with a clear separation of concerns.
- **Frontend**: A Single Page Application (SPA) built with React and TypeScript, communicating with the backend via RESTful APIs.
- **Backend**: A FastAPI (Python) server that handles business logic, authentication, and database interactions.
- **Database**: SQLite with SQLAlchemy ORM for relational data storage.
- **AI Service**: Integration with Google Gemini API for generative AI capabilities.

### 1.2 Diagram
```mermaid
graph TD
    Client[React Frontend] <--> API[FastAPI Backend]
    API <--> DB[(SQLite Database)]
    API <--> External[Gemini AI Service]
```

---

## 2. Database Design

### 2.1 Schema Overview
The database consists of users, their learning activities, and knowledge base content.

### 2.2 Models

**User**
- `id` (Integer, PK): Unique identifier.
- `email` (String, Unique): User email for login.
- `hashed_password` (String): Securely stored password.
- `full_name` (String): User's display name.
- `xp` (Integer): Gamification points.
- `level` (Integer): User level.
- `streak` (Integer): Daily login streak.

**Collection**
- `id` (Integer, PK): DB identifier.
- `title` (String): Name of the collection (e.g., "Python Snippets").
- `user_id` (Integer, FK): Owner of the collection.

**Note**
- `id` (Integer, PK): DB identifier.
- `title` (String): Title of the note.
- `content` (Text): Markdown content of the note.
- `collection_id` (Integer, FK): Parent collection.

---

## 3. API Design

### 3.1 Authentication (`/auth`)
- `POST /login`: Authenticate user and return JWT access token.
- `POST /signup`: Register a new user account.

### 3.2 Users (`/users`)
- `GET /me`: Retrieve current user profile and stats.
- `POST /me/password`: Change user password.
- `DELETE /me`: Delete user account.

### 3.3 Learning (`/learn`)
- `POST /explain`: Send a query to the AI assistant for explanation.
- `POST /documentation`: Send code to generate documentation.

### 3.4 Knowledge (`/knowledge`)
- `GET /collections`: List user collections.
- `POST /collections`: Create a new collection.
- `POST /notes`: Create a new note.
- `PUT /notes/{id}`: Update a note.
- `DELETE /notes/{id}`: Delete a note.

---

## 4. Frontend Design

### 4.1 Component Structure
- **App**: Root component handling routing and providers (Auth, Theme).
- **Layouts**:
  - `MainLayout`: Sidebar navigation, top bar, and main content area.
- **Pages**:
  - `Dashboard`: Overview of stats, streaks, and recommendations.
  - `LearningAssistant`: Chat interface for AI interaction.
  - `CodeDocs`: Tool for generating code documentation.
  - `KnowledgeBase`: Library view for collections and notes.
  - `Settings`: User profile and security management.
  - `HelpCenter`: FAQ and support resources.

### 4.2 State Management
- **AuthContext**: Manages global authentication state (user object, login/logout methods).
- **ThemeContext**: Manages light/dark mode preference.
- **Local State**: Component-level state for forms, toggles, and data fetching.

### 4.3 UI/UX Principles
- **Monochrome Theme**: High-contrast black and white aesthetic for focus and clarity.
- **Glassmorphism**: Subtle use of transparency and blur effects in cards and modals.
- **Responsive Design**: Mobile-first approach using TailwindCSS breakpoints.
- **Micro-interactions**: Smooth transitions and hover effects to enhance engagement.

---

## 5. Security Design

### 5.1 Authentication
- **JWT (JSON Web Tokens)**: Used for stateless session management. Tokens expire after a set duration.
- **Password Hashing**: Passwords are hashed using `bcrypt` before database storage.

### 5.2 Data Isolation
- **Row-Level Security Logic**: All API endpoints filter queries by `current_user.id` to ensure users can only access their own data.
- **Chat History**: Stored in local storage with a `user_id` prefix to prevent cross-session leakage on shared devices.

