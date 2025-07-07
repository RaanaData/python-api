# project Structure
- Backend
- Frontend
- README

# Backend - run (Python - fastapi)
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend - run (React with vite)
cd frontend react
npm install
npm run dev

# Swagger Doc :
 http://localhost:8000/docs

# Backend test (pytest)
cd backend
pytest

# frontend test (jest)
cd frontend react
npm test

# Assumptions
- Each user is identified by their email stored in localStorage and used for user_id.
- I used an API key authentication for simplicity in this assignment. In a real-world project, I would use OAuth2 or JWT for more secure and flexible authentication.

# AI Assistance (Chatgpt)

## Frontend Testing:
-- AI was used to help install and configure Jest properly for React + Vite, as I encountered compatibility issues.
-- Solving some warnings in Frontend

## BEM Naming : 
-- AI supported me in structuring CSS class names using the BEM methodology and organizing class names.