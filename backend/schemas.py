from pydantic import BaseModel


class EquipmentCreate(BaseModel):
    equipment_id: str
    equipment_name: str
    category: str
    manufacturer: str
    location: str
    installation_date: str
    last_maintenance: str
    next_maintenance: str
    status: str


class EquipmentResponse(EquipmentCreate):
    id: int

    class Config:
        from_attributes = True