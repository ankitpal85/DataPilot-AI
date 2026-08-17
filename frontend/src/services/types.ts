export interface Product {
  _id: string;
  _confidence: number;
  _needs_review: boolean;
  _validation_status: string;
  Mfg_Part_Num: string;
  Part_Desc: string;
  Part_Manuf: string;
  E1_Brand: string;
  MANUFACTURER_NAME: string;
  BRAND_NAME: string;
  Classpath: string;
  Dept: string;
  Class: string;
  Fine: string;
  UNSPSC: string;
  MOBILE_DESC: string;
  INVOICE_DESC: string;
  SHORT_DESC: string;
  LONG_DESC1: string;
  RETAIL_DESC: string;
  MARKETING_DESCRIPTION: string;
  UPC: string;
  EAN: string;
  GTIN: string;
  "Product Image": string;
  "MFR URL": string;
  "Ref URL 1": string;
  "Specification Sheet": string;
  "SDS": string;
  [key: string]: any;
}

export interface Stats {
  total_records: number;
  high_confidence_count: number;
  needs_review_count: number;
  enrichment_percentage: number;
  total_normalized_attributes: number;
  total_columns_generated: number;
}

export interface EvaluationReport {
  report_id: string;
  generated_at: string;
  summary: {
    total_records_evaluated: number;
    overall_quality_score: number;
    high_confidence_records: number;
    needs_human_review_records: number;
    total_columns_generated: number;
  };
  field_coverage_metrics: {
    manufacturer_resolution_rate: string;
    brand_extraction_rate: string;
    unspsc_classification_rate: string;
    attribute_triplets_completeness_rate: string;
  };
  agents_performance: Array<{
    agent: string;
    status: string;
    accuracy?: string;
    evidence_links_found?: number;
    descriptions_generated?: number;
    conversions_applied?: number;
    compliance_checks?: number;
    flagged_rate?: string;
  }>;
  validation_discrepancies: Array<{
    rule: string;
    status: string;
    details: string;
  }>;
}

export interface AppSettings {
  gemini_api_key_set: boolean;
  gemini_api_key_masked: string;
  llm_model: string;
  hybrid_mode: boolean;
}
