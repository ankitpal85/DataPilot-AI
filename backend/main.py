import os
from typing import Optional, List, Dict, Any
from fastapi import FastAPI, UploadFile, File, Response, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

try:
    from backend.enrichment_engine import process_csv_dataset, export_to_csv_bytes, generate_evaluation_report, DELIVERY_HEADERS
    from backend.database import init_db, get_db
except ModuleNotFoundError:
    from enrichment_engine import process_csv_dataset, export_to_csv_bytes, generate_evaluation_report, DELIVERY_HEADERS
    from database import init_db, get_db

app = FastAPI(
    title="DataPilot AI API",
    description="UniHack Product Intelligence & 252-Column Enrichment Engine API",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory store + database sync for MVP execution
CURRENT_DATASET: List[Dict[str, Any]] = []
CURRENT_SETTINGS: Dict[str, Any] = {
    "gemini_api_key": os.getenv("GEMINI_API_KEY", ""),
    "llm_model": "gemini-2.5-flash",
    "hybrid_mode": True
}
CURRENT_STATS: Dict[str, Any] = {
    "total_records": 0,
    "high_confidence_count": 0,
    "needs_review_count": 0,
    "enrichment_percentage": 0.0,
    "total_normalized_attributes": 0,
    "total_columns_generated": 252
}

SAMPLE_CSV_PATH = os.path.join(os.path.dirname(__file__), "..", "Unihack_ Sample Dataset - Input.csv")


class ProductUpdatePayload(BaseModel):
    MANUFACTURER_NAME: Optional[str] = None
    BRAND_NAME: Optional[str] = None
    Classpath: Optional[str] = None
    SHORT_DESC: Optional[str] = None
    LONG_DESC1: Optional[str] = None
    UNSPSC: Optional[str] = None
    attributes: Optional[Dict[str, str]] = None
    _confidence: Optional[float] = None
    _needs_review: Optional[bool] = None


class SettingsPayload(BaseModel):
    gemini_api_key: Optional[str] = None
    llm_model: Optional[str] = None
    hybrid_mode: Optional[bool] = None


@app.on_event("startup")
def load_default_sample():
    """Auto-initialize database and load sample dataset on startup if available."""
    global CURRENT_DATASET, CURRENT_STATS
    try:
        init_db()
        print("[STARTUP] SQLite Database initialized.")
    except Exception as e:
        print(f"[STARTUP WARN] DB Init error: {e}")

    if os.path.exists(SAMPLE_CSV_PATH):
        try:
            with open(SAMPLE_CSV_PATH, "r", encoding="utf-8") as f:
                content = f.read()
                CURRENT_DATASET, CURRENT_STATS = process_csv_dataset(content)
                print(f"[STARTUP] Successfully processed sample dataset: {len(CURRENT_DATASET)} records.")
        except Exception as e:
            print(f"[STARTUP WARN] Failed to load sample dataset: {e}")


@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "app": "DataPilot AI - Product Intelligence Engine",
        "db_status": "sqlite_ready",
        "llm_hybrid_mode": CURRENT_SETTINGS["hybrid_mode"]
    }


@app.get("/api/stats")
def get_stats():
    return CURRENT_STATS


@app.post("/api/upload")
async def upload_csv(file: UploadFile = File(...)):
    global CURRENT_DATASET, CURRENT_STATS
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported.")
    
    contents = await file.read()
    csv_text = contents.decode("utf-8", errors="replace")
    
    CURRENT_DATASET, CURRENT_STATS = process_csv_dataset(csv_text)
    return {
        "message": f"Successfully processed {len(CURRENT_DATASET)} product records.",
        "stats": CURRENT_STATS
    }


@app.post("/api/load-sample")
def load_sample():
    global CURRENT_DATASET, CURRENT_STATS
    if not os.path.exists(SAMPLE_CSV_PATH):
        raise HTTPException(status_code=444, detail="Sample dataset file not found on server.")
    
    with open(SAMPLE_CSV_PATH, "r", encoding="utf-8") as f:
        content = f.read()
        CURRENT_DATASET, CURRENT_STATS = process_csv_dataset(content)
        
    return {
        "message": f"Loaded {len(CURRENT_DATASET)} sample product records.",
        "stats": CURRENT_STATS
    }


@app.get("/api/products")
def get_products(page: int = 1, limit: int = 20, filter_review: Optional[bool] = None, search: Optional[str] = None):
    data = CURRENT_DATASET

    if filter_review is not None:
        data = [r for r in data if r.get("_needs_review") == filter_review]

    if search:
        s = search.lower()
        data = [
            r for r in data
            if s in str(r.get("Mfg_Part_Num", "")).lower() or
               s in str(r.get("Part_Desc", "")).lower() or
               s in str(r.get("MANUFACTURER_NAME", "")).lower() or
               s in str(r.get("BRAND_NAME", "")).lower()
        ]

    total = len(data)
    start = (page - 1) * limit
    end = start + limit
    paginated = data[start:end]

    return {
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // max(limit, 1),
        "products": paginated
    }


@app.put("/api/products/{product_id}")
def update_product(product_id: str, payload: ProductUpdatePayload):
    global CURRENT_DATASET
    for prod in CURRENT_DATASET:
        if prod.get("_id") == product_id:
            if payload.MANUFACTURER_NAME is not None:
                prod["MANUFACTURER_NAME"] = payload.MANUFACTURER_NAME
            if payload.BRAND_NAME is not None:
                prod["BRAND_NAME"] = payload.BRAND_NAME
            if payload.Classpath is not None:
                prod["Classpath"] = payload.Classpath
            if payload.SHORT_DESC is not None:
                prod["SHORT_DESC"] = payload.SHORT_DESC
            if payload.LONG_DESC1 is not None:
                prod["LONG_DESC1"] = payload.LONG_DESC1
            if payload.UNSPSC is not None:
                prod["UNSPSC"] = payload.UNSPSC
            
            # Allow updating 50 Attribute Triplets dynamically
            if payload.attributes:
                for k, v in payload.attributes.items():
                    prod[k] = v
            
            # Approve item in human review
            prod["_needs_review"] = False
            prod["_confidence"] = 1.0
            prod["_validation_status"] = "HUMAN_APPROVED"
            
            # Recalculate stats
            recalculate_stats()
            return {"message": "Product updated and approved successfully", "product": prod}
            
    raise HTTPException(status_code=404, detail="Product not found")


@app.get("/api/evaluation-report")
def get_evaluation_report():
    if not CURRENT_DATASET:
        raise HTTPException(status_code=400, detail="No products available to generate evaluation report.")
    
    report = generate_evaluation_report(CURRENT_DATASET)
    return report


@app.get("/api/settings")
def get_settings():
    # Mask API key for security
    masked_key = ""
    if CURRENT_SETTINGS["gemini_api_key"]:
        key = CURRENT_SETTINGS["gemini_api_key"]
        masked_key = f"{key[:4]}...{key[-4:]}" if len(key) > 8 else "***"
    return {
        "gemini_api_key_set": bool(CURRENT_SETTINGS["gemini_api_key"]),
        "gemini_api_key_masked": masked_key,
        "llm_model": CURRENT_SETTINGS["llm_model"],
        "hybrid_mode": CURRENT_SETTINGS["hybrid_mode"]
    }


@app.post("/api/settings")
def update_settings(payload: SettingsPayload):
    global CURRENT_SETTINGS
    if payload.gemini_api_key is not None:
        CURRENT_SETTINGS["gemini_api_key"] = payload.gemini_api_key
    if payload.llm_model is not None:
        CURRENT_SETTINGS["llm_model"] = payload.llm_model
    if payload.hybrid_mode is not None:
        CURRENT_SETTINGS["hybrid_mode"] = payload.hybrid_mode
    return {"message": "Settings updated successfully", "settings": get_settings()}


@app.get("/api/export")
def export_csv():
    if not CURRENT_DATASET:
        raise HTTPException(status_code=400, detail="No dataset available to export.")
        
    csv_bytes = export_to_csv_bytes(CURRENT_DATASET)
    return Response(
        content=csv_bytes,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=DataPilot_AI_Enriched_252_Columns.csv"}
    )


def recalculate_stats():
    global CURRENT_STATS
    total = len(CURRENT_DATASET)
    high_conf = sum(1 for r in CURRENT_DATASET if not r.get("_needs_review"))
    low_conf = total - high_conf
    
    CURRENT_STATS["total_records"] = total
    CURRENT_STATS["high_confidence_count"] = high_conf
    CURRENT_STATS["needs_review_count"] = low_conf
    CURRENT_STATS["enrichment_percentage"] = round((high_conf / max(total, 1)) * 100, 1)
