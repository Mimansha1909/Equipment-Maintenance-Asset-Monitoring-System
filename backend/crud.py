from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from models import Equipment
from schemas import EquipmentCreate


def create_equipment(db: Session, equipment: EquipmentCreate):

    new_equipment = Equipment(
        equipment_id=equipment.equipment_id,
        equipment_name=equipment.equipment_name,
        category=equipment.category,
        manufacturer=equipment.manufacturer,
        location=equipment.location,
        installation_date=equipment.installation_date,
        last_maintenance=equipment.last_maintenance,
        next_maintenance=equipment.next_maintenance,
        status=equipment.status
    )

    db.add(new_equipment)

    try:

        db.commit()
        db.refresh(new_equipment)

    except IntegrityError:

        db.rollback()
        raise ValueError("Equipment ID already exists.")

    return new_equipment


def get_all_equipment(db: Session):

    return db.query(Equipment).all()


def get_equipment(db: Session, equipment_id: int):

    return db.query(Equipment).filter(
        Equipment.id == equipment_id
    ).first()


def update_equipment(
    db: Session,
    equipment_id: int,
    equipment: EquipmentCreate
):

    item = get_equipment(db, equipment_id)

    if item is None:
        return None

    item.equipment_id = equipment.equipment_id
    item.equipment_name = equipment.equipment_name
    item.category = equipment.category
    item.manufacturer = equipment.manufacturer
    item.location = equipment.location
    item.installation_date = equipment.installation_date
    item.last_maintenance = equipment.last_maintenance
    item.next_maintenance = equipment.next_maintenance
    item.status = equipment.status

    db.commit()
    db.refresh(item)

    return item


def delete_equipment(
    db: Session,
    equipment_id: int
):

    item = get_equipment(db, equipment_id)

    if item is None:
        return None

    db.delete(item)
    db.commit()

    return item