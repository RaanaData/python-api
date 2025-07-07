from fastapi import FastAPI, HTTPException, Depends
from model import Bottle
#from database import bottles_db
from authentication import validate_api_key
from datetime import datetime
from uuid import uuid4
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from model import Bottle

app = FastAPI()

bottles_db: List[Bottle] = []

bOTTLES_JSON = "bottles.json"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/bottles", response_model=Bottle, dependencies=[Depends(validate_api_key)])
def add_bottle(bottle: Bottle):
    for bo in bottles_db:
        if bo.barcode == bottle.barcode and not bo.refunded:
            raise HTTPException(
                status_code=402,
                detail="The barcode has already been submitted but not yet refunded"
            )
    
    bottle.id = len(bottles_db) + 1
    bottles_db.append(bottle)
    return bottle
    
@app.get("/bottles")
def get_bottles():
    return bottles_db   

@app.get("/bottletypes")
def get_bottle_types():
    return ["Plastic", "Glass", "Metal"]

@app.get("/balance/{user_id}")
def get_balance(user_id: str):
    total = sum(b.deposit_value for b in bottles_db if b.user_id == user_id and not b.refunded)
    return total

@app.post("/redeem/{user_id}")
def redeem_bottles(user_id: str):
    refunded = 0
    for b in bottles_db:
        if b.user_id == user_id and not b.refunded:
            b.refunded = True
            refunded += b.deposit_value

    if refunded == 0:
        raise HTTPException(status_code=404, detail="No refundable bottles found for this user")

    return refunded