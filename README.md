# FastAPI_Learnings

# 🛒 FastAPI & React E-Commerce Inventory Manager

Welcome to the E-Commerce Inventory Management project! This is a full-stack web application designed to handle product catalogs, including viewing, creating, updating, and removing warehouse inventory items.

---

## ⚠️ Project Status: Learning Phase & In Progress

> **Important Note:** This repository is a dedicated **learning project** built to explore full-stack development, API integration, and database connectivity. 
> 
> The project is **actively in progress** 🛠️. New features, code refactoring, and optimizations are being added continuously as I learn and implement best practices. It is not intended for production environments.

---

## 🛠️ Tech Stack

### Backend
* **Python** & **FastAPI** (High-performance web framework for building APIs)
* **Uvicorn** (ASGI server implementation)
* **Pydantic** (Data validation and settings management)
* **SQLAlchemy** / **PostgreSQL** (Database interaction and storage)

### Frontend
* **React** with **TypeScript** (UI component-based framework with strong type-safety)
* **Vite** (Ultra-fast local development environment and bundler)
* **Tailwind CSS v4** (Modern utility-first styling utility framework)

---

## 🚀 Key Features Implemented So Far

* **Full CRUD Operations**: Fully functional endpoints to Create, Read, Update, and Delete products matching the backend schema rules.
* **Responsive Client Dashboard**: Built with a clean dashboard layout that displays visual stock levels (with indicator alerts for out-of-stock statuses).
* **Automated Data Type Matching**: Synchronized TypeScript data interfaces mapped directly from backend Pydantic models.
* **CORS Integration**: Enabled secure resource sharing allowing ports `5173` and `8000` to cross-communicate efficiently.

---

## 💻 Local Setup Instructions

To run this project on your machine local host environment, follow these steps:

### 1. Run the Backend
1. Navigate to the root directory.
2. Install python dependencies:
   ```bash
   pip install -r requirements.txt
