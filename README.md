# Nexus Analytics Dashboard

A premium, AI-powered analytics dashboard built with React (Vite) and FastAPI.

## Features

- **Premium UI**: Modern Light Theme with Soft UI aesthetics.
- **Real-time AI Insights**: AI-generated business insights with **Smart Search** filtering.
- **Interactive Charts**: Revenue forecasting, traffic analysis, and engagement metrics.
- **Navigation**: Dedicated views for **Dashboard**, **Analytics**, and **Reports**.
- **Data Management**: Drag-and-drop **Upload** and CSV **Export** capabilities.

## Screenshots

### Dashboard Overview
The main hub for key performance indicators and revenue forecasting.
![Dashboard](docs/screenshots/dashboard.png)

### Analytics View
Detailed traffic and user engagement analysis.
![Analytics](docs/screenshots/analytics.png)

### Smart Search
Real-time filtering of AI insights.
![Smart Search](docs/screenshots/search.png)

### Upload Data
Drag-and-drop interface for data ingestion.
![Upload Modal](docs/screenshots/upload.png)

## Usage Guide

### 1. Navigation
Use the **Sidebar** to switch between views:
- **Dashboard**: High-level overview of KPIs and revenue.
- **Analytics**: Detailed charts on traffic sources and user behavior.
- **Reports**: Access and download generated reports.

### 2. Smart Search
Type in the **TopBar search field** to instantly filter the **AI Insights** panel. Try searching for "Revenue", "Churn", or "Growth".

### 3. Data Management
- **Upload**: Click "Upload Data" in the sidebar to open the drag-and-drop modal.
- **Export**: Click the "Export" button in the TopBar to download a CSV report of the current dashboard data.

## Tech Stack

- **Frontend**: React, Vite, Framer Motion, Recharts, Lucide React, Vanilla CSS (Variables & Glassmorphism).
- **Backend**: FastAPI, Python.

## Getting Started

### Prerequisites

- Node.js (v16+)
- Python (v3.8+)

### Installation

1.  **Backend Setup**:
    ```bash
    cd backend
    pip install -r requirements.txt
    ```

2.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    ```

### Running the Application

1.  **Start the Backend**:
    ```bash
    cd backend
    uvicorn main:app --reload
    ```
    The API will be available at `http://localhost:8000`.

2.  **Start the Frontend**:
    ```bash
    cd frontend
    npm run dev
    ```
    The dashboard will be available at `http://localhost:5173`.

## Project Structure

- `backend/`: FastAPI application and ML logic.
- `frontend/`: React application.
  - `src/components/`: Reusable UI components (KPICard, SalesChart, etc.).
  - `src/index.css`: Global styles and design tokens.
