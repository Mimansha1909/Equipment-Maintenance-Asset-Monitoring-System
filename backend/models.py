from sqlalchemy import Column, Integer, String
from database import Base


class Equipment(Base):

    __tablename__ = "equipment"

    id = Column(Integer, primary_key=True, index=True)

    equipment_id = Column(String, unique=True, index=True)

    equipment_name = Column(String)

    category = Column(String)

    manufacturer = Column(String)

    location = Column(String)

    installation_date = Column(String)

    last_maintenance = Column(String)

    next_maintenance = Column(String)

    status = Column(String)