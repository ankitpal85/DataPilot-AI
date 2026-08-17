import os
import json
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy import create_engine, Column, String, Float, Boolean, Text, DateTime, Integer
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DB_PATH = os.path.join(os.path.dirname(__file__), "datapilot.db")
DATABASE_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class ProductRecordDB(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, index=True)
    mfg_part_num = Column(String, index=True)
    part_desc = Column(Text)
    manufacturer_name = Column(String, index=True)
    brand_name = Column(String, index=True)
    classpath = Column(String, index=True)
    confidence = Column(Float)
    needs_review = Column(Boolean, default=False)
    validation_status = Column(String, default="VALIDATED")
    
    # Store full 252-column JSON string
    full_data_json = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self) -> Dict[str, Any]:
        data = json.loads(self.full_data_json) if self.full_data_json else {}
        data["_id"] = self.id
        data["_confidence"] = self.confidence
        data["_needs_review"] = self.needs_review
        data["_validation_status"] = self.validation_status
        return data


class EvaluationReportDB(Base):
    __tablename__ = "evaluation_reports"

    id = Column(String, primary_key=True, index=True)
    generated_at = Column(DateTime, default=datetime.utcnow)
    total_records = Column(Integer)
    high_confidence_records = Column(Integer)
    needs_review_records = Column(Integer)
    attribute_completeness_rate = Column(Float)
    report_json = Column(Text)


def init_db():
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        return db
    finally:
        pass
