from fastapi.testclient import TestClient
from main import app, bottles_db

client = TestClient(app)

def test_get_bottles():
    bottles_db.clear()
    bottles_db.append({
       "user_id": "user1",
        "brand": "brand1",
        "type": "Plastic",
        "deposit_value": 0.25,
        "barcode": "YXYXYX",
        "refunded": False,
        "timestamp": "2025-07-04T12:00:00"
    })
    response = client.get("/bottles")
    assert response.status_code == 200
    data = response.json();
    assert isinstance(data, list)
    assert data[0]["brand"] == "brand1"
    assert data[0]["barcode"] == "YXYXYX"

def test_add_bottle():
    bottles_db.clear()
    bottle_data = {
        "user_id": "user2",
        "brand": "brand2",
        "type": "Plastic",
        "deposit_value": 0.25,
        "barcode": "DFDFDF",
        "timestamp": "2025-07-04T12:00:00"
    }

    response = client.post("/bottles", json=bottle_data)
    assert response.status_code == 200
    assert response.json()["brand"] == "brabd2"

