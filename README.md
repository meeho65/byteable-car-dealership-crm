# Byteable AI Challenge: Car Dealership CRM

**Applicant Name:** Meenhoon Khan
**Role Applied For:** Paid Internship / Paid Role

## 📹 Demo Video
**Loom Link:** https://youtu.be/zSBRBg-R9W4

---

## 🚀 Project Overview
This project is a Base CRM for a **[Law Firm / Car Dealership / Ad Agency]** built using the Byteable AI workflow.

### Core Features Implemented
- [ ] **CRM Core:** Contacts, Deals
- [ ] **Dashboard:** High-level analytics widgets
- [ ] **Behavior Tracking:** Update, Edit, Deletete
- [ ] **Agentic Workflow:** OpenAi API for car AI generated car description
- [ ] **Public API:** OpenAI

---

## 🛠 Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Python (Django + Django REST Framework)
- **Database:** SQLite

---

## 🤖 The Agentic Workflow
**Agent Name:** Deal description provider
**Description:**
[Briefly explain what your agent does. Example: "Agent takes make, model year and price of car and generate the description how is the deal"]

**How to test it:**
1. Go to Add vehicle 
2. Click save
3. Observe Description

---

## 🔌 Byteable Web to VS Code Workflow
*Documentation of the required platform workflow.*

1. **Prototype:** Started in Byteable.ai Web.
2. **Migration:** Connected GitHub via PAT and cloned to local VS Code.
3. **Extension:** Used Byteable AI VS Code Extension for [Specific feature or general coding].

**LLM/API Key Notes:**
*[If the extension requested an OpenRouter key or other API keys, describe what happened here and how you resolved it.]*

---

## ⚙️ Setup & Installation

### 1. Clone the repo
```bash
git clone [your-repo-link]
cd [folder-name]
```

### 2. Install Dependencies
```bash
npm install
# or
pip install -r requirements.txt
```

### 3. Environment Variables
Create a `.env` file in the root directory and add the following:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication (If applicable)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
NEXTAUTH_SECRET="..."

# API Keys (If applicable)
OPENROUTER_API_KEY="..."
EXTERNAL_API_KEY="..."
```

### 4. Database Setup
```bash
# Run migrations or setup script
npx prisma db push
# or
python manage.py migrate
```

### 5. Run the App
```bash
npm run dev
# Open http://127.0.0.1:8000/
```

---

## ⚖️ Trade-offs & Future Improvements
Due to the 4-hour timebox, I made the following decisions:

**Trade-off:** functionalities are not much, auth isnt implemented

**What I'd do next:**
- Implement customer side, Add AI chat bot for customer ease, auth

---
