from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random
import time

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Analytics Dashboard API"}

@app.get("/api/kpis")
def get_kpis():
    # Mock KPI data
    return {
        "total_revenue": 1250000,
        "active_users": 4500,
        "customer_satisfaction": 4.8,
        "churn_rate": 2.1
    }

@app.get("/api/predictions")
def get_predictions():
    # Mock ML predictions (e.g., sales forecast)
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    sales = [100, 120, 115, 130, 145, 160]
    predicted_sales = [165, 175, 180] # Next 3 months
    
    return {
        "historical": [{"month": m, "value": v} for m, v in zip(months, sales)],
        "forecast": [{"month": m, "value": v} for m, v in zip(["Jul", "Aug", "Sep"], predicted_sales)]
    }

@app.get("/api/satisfaction")
def get_satisfaction_metrics():
    # Mock data for Radar Chart
    return [
        {"subject": "Support", "A": 120, "fullMark": 150},
        {"subject": "Speed", "A": 98, "fullMark": 150},
        {"subject": "Reliability", "A": 86, "fullMark": 150},
        {"subject": "Price", "A": 99, "fullMark": 150},
        {"subject": "Features", "A": 85, "fullMark": 150},
        {"subject": "UX", "A": 65, "fullMark": 150}
    ]

@app.get("/api/revenue-category")
def get_revenue_category():
    # Mock data for Bar Chart
    return [
        {"name": "Enterprise", "value": 4000},
        {"name": "SMB", "value": 3000},
        {"name": "Consumer", "value": 2000},
        {"name": "Gov", "value": 2780},
        {"name": "Edu", "value": 1890},
    ]

@app.get("/api/insights")
def get_ai_insights():
    # Mock AI generated insights
    insights = [
        "Revenue is projected to grow by 12% next quarter based on current trends.",
        "Customer churn risk is highest among users with < 3 logins per month.",
        "Product X is gaining traction in the European market."
    ]
    return {"insights": insights}
