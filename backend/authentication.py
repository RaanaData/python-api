from fastapi import Header, HTTPException

API_KEY = 'ABCDEFG'

def validate_api_key(x_api_key: str = Header(...)):
    if x_api_key != API_KEY:
        raise HTTPException(status_code = 400, detail = "Invalid key")