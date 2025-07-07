## project Structure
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