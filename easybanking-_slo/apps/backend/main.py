from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from prometheus_fastapi_instrumentator import Instrumentator

app = FastAPI(title="Easy Banking API")

# CORS middleware to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # You can restrict this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (for demo purposes only)
users = {}
balances = {}

# Pydantic models
class User(BaseModel):
    email: str
    password: str

class TransferRequest(BaseModel):
    from_email: str
    to_email: str
    amount: float

# Health check endpoint
@app.get("/health")
def health():
    return {"status": "ok"}

# Register new users
@app.post("/register")
def register(user: User):
    if user.email in users:
        raise HTTPException(status_code=400, detail="User already exists")
    users[user.email] = user.password
    balances[user.email] = 1000.00  # Starting balance
    return {"message": "User registered successfully"}

# Login users
@app.post("/login")
def login(user: User):
    if user.email not in users or users[user.email] != user.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {"message": "Login successful", "email": user.email}

# Check account balance
@app.get("/balance/{email}")
def get_balance(email: str):
    if email not in balances:
        raise HTTPException(status_code=404, detail="User not found")
    return {"email": email, "balance": balances[email]}

# Transfer money between users
@app.post("/transfer")
def transfer(transfer_request: TransferRequest):
    if transfer_request.from_email not in balances:
        raise HTTPException(status_code=404, detail="Sender not found")
    if transfer_request.to_email not in balances:
        raise HTTPException(status_code=404, detail="Recipient not found")
    if balances[transfer_request.from_email] < transfer_request.amount:
        raise HTTPException(status_code=400, detail="Insufficient funds")

    balances[transfer_request.from_email] -= transfer_request.amount
    balances[transfer_request.to_email] += transfer_request.amount

    return {
        "status": "success",
        "from": transfer_request.from_email,
        "to": transfer_request.to_email,
        "amount": transfer_request.amount,
    }

# Expose Prometheus metrics
Instrumentator().instrument(app).expose(app)

