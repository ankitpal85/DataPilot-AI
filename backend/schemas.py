"""
UniHack Product Intelligence Engine - Data Contracts & Pydantic Schemas
"""

from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field


class AttributeItemContract(BaseModel):
    label: str
    value: str
    uom: Optional[str] = None
    confidence: float = 1.0
    source: str = "enrichment_pipeline"
    source_type: str = "master_data"
    validation_status: str = "PASSED"
    extraction_method: str = "hybrid_agent"


class CanonicalProductContract(BaseModel):
    product_id: str
    mfg_part_number: str
    raw_description: str
    manufacturer: Dict[str, Any]
    brand: Dict[str, Any]
    classification: Dict[str, Any]
    attributes: List[AttributeItemContract] = Field(default_factory=list)
    descriptions: Dict[str, str] = Field(default_factory=dict)
    features: List[str] = Field(default_factory=list)
    evidence_urls: List[str] = Field(default_factory=list)
    overall_confidence: float
    needs_review: bool
    validation_status: str


def calculate_multi_factor_confidence(
    evidence_quality: float,
    master_data_match: float,
    rule_compliance: float,
    field_completeness: float,
    llm_confidence: float = 0.90
) -> float:
    """
    Multi-Factor Confidence Scoring Formula (Section 13 of Remaining Documentation Spec):
    Final Confidence = (25% Evidence Quality) + (20% Master Data Match) + 
                       (20% Rule Compliance) + (20% Field Completeness) + (15% LLM Confidence)
    """
    final_score = (
        (0.25 * evidence_quality) +
        (0.20 * master_data_match) +
        (0.20 * rule_compliance) +
        (0.20 * field_completeness) +
        (0.15 * llm_confidence)
    )
    return round(final_score, 2)
