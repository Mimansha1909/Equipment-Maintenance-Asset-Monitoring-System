from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, SessionLocal
from schemas import EquipmentCreate, EquipmentResponse
import crud

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# ---------------- CORS ---------------- #

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------- #


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def home():
    return {
        "message": "Equipment Maintenance & Asset Monitoring System"
    }


@app.post("/equipment", response_model=EquipmentResponse)
def add_equipment(
    equipment: EquipmentCreate,
    db: Session = Depends(get_db)
):
    try:
        return crud.create_equipment(db, equipment)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/equipment", response_model=list[EquipmentResponse])
def get_equipment(
    db: Session = Depends(get_db)
):
    return crud.get_all_equipment(db)


@app.get("/equipment/{equipment_id}", response_model=EquipmentResponse)
def get_single_equipment(
    equipment_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_equipment(db, equipment_id)


@app.put("/equipment/{equipment_id}", response_model=EquipmentResponse)
def update_equipment(
    equipment_id: int,
    equipment: EquipmentCreate,
    db: Session = Depends(get_db)
):
    return crud.update_equipment(
        db,
        equipment_id,
        equipment
    )


@app.delete("/equipment/{equipment_id}")
def delete_equipment(
    equipment_id: int,
    db: Session = Depends(get_db)
):
    crud.delete_equipment(db, equipment_id)

    return {
        "message": "Equipment deleted successfully"
    }