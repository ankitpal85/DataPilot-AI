# UniHack Product Intelligence Engine

## Product Requirements Document (PRD)

**Version:** 1.0\
**Status:** Hackathon MVP / Production-Ready Architecture Proposal\
**Product Type:** AI-powered B2B Product Data Enrichment Platform\
**Primary Users:** Industrial distributors, catalog teams, product data
managers, e-commerce teams, reviewers\
**Primary Goal:** Transform incomplete, inconsistent raw industrial
product data into structured, validated, search-ready product
intelligence.

------------------------------------------------------------------------

# 1. Executive Summary

Industrial manufacturers and distributors maintain large product
catalogs containing incomplete, abbreviated, inconsistent, and poorly
standardized product information. A raw catalog record may contain only
a manufacturer part number, short description, manufacturer/supplier
name, and unreliable brand fields.

The UniHack Product Intelligence Engine solves this problem through an
AI-assisted enrichment pipeline.

The platform accepts raw product data and produces a standardized
delivery record containing:

-   Manufacturer and brand identity
-   Product classification and classpath
-   Manufacturer part number and alternate identifiers
-   Multiple customer-facing descriptions
-   Product features
-   Category-specific attributes
-   Normalized units of measure
-   Controlled vocabulary values
-   Product identifiers such as UPC/EAN/GTIN/UNSPSC when available
-   Dimensions, weight, volume and packaging information
-   Product images and technical document references
-   Country of origin and discontinued status when available
-   Source/evidence URLs
-   Confidence and validation status
-   Human-review flags for uncertain records

The expected delivery format supplied for the challenge contains **252
output fields**, including 50 attribute triplets (`ATTRIBUTE_LABEL`,
`ATTRIBUTE_VALUE`, `ATTRIBUTE_UOM`) plus content, identifiers,
measurements, assets, documents and metadata.

The platform should not rely on a single generative AI prompt. It should
use a hybrid architecture combining deterministic data processing,
master-data lookup, controlled vocabularies, retrieval-augmented
generation (RAG), specialized AI agents, validation rules and
human-in-the-loop review.

------------------------------------------------------------------------

# 2. Problem Statement

## 2.1 Current Problem

Raw industrial catalog data frequently contains:

-   Abbreviated descriptions
-   Missing brands
-   Multiple spellings for the same manufacturer
-   Supplier/distributor names mixed with manufacturer names
-   Missing product attributes
-   Non-standard units
-   Inconsistent capitalization
-   Placeholder values
-   Category-specific information stored as free text
-   Missing source documentation
-   Missing or inconsistent digital assets

For example, a raw record may look like:

``` text
Mfg_Part_Num: PDSH4816AF
Part_Desc: PDSH4816AF Dishwasher SS - Display Only
E1_Brand: -- Unbranded --
Unilog_Brand: -- No Unilog Brand --
DIB_Brand: -- No DIB Brand --
Part_Manuf: Appliance Dealers Cooperative (APPDE)
```

The challenge is to transform this into a complete, standardized product
record without inventing unsupported information.

## 2.2 Business Impact

Poor product data causes:

-   Weak search results
-   Poor product discoverability
-   Duplicate products
-   Incorrect filtering
-   Low-quality e-commerce pages
-   Manual cataloging effort
-   Inconsistent descriptions
-   Customer confusion
-   Difficult marketplace/distributor integration
-   Higher operational cost

------------------------------------------------------------------------

# 3. Product Vision

> **Build an evidence-driven AI product enrichment engine that converts
> messy industrial product information into accurate, standardized,
> validated and commerce-ready product intelligence at scale.**

The system should behave like an intelligent catalog analyst rather than
a generic chatbot.

------------------------------------------------------------------------

# 4. Goals

## 4.1 Primary Goals

1.  Accept raw CSV product records.
2.  Clean and normalize input data.
3.  Identify manufacturer and brand using evidence and master data.
4.  Classify products into the correct taxonomy.
5.  Retrieve category-specific attribute requirements.
6.  Extract product attributes from available evidence.
7.  Normalize units and values.
8.  Validate generated values against controlled vocabularies and rules.
9.  Generate multiple descriptions according to content requirements.
10. Preserve source/evidence information.
11. Calculate field-level and record-level confidence.
12. Flag uncertain records for human review.
13. Produce the required delivery format.
14. Support batch processing of 1,000+ products.
15. Provide a dashboard for monitoring, review and export.

## 4.2 Secondary Goals

-   Reduce manual enrichment effort.
-   Improve consistency across products.
-   Make every generated value traceable.
-   Support multiple product categories.
-   Allow new categories and rules to be added without rewriting the
    whole application.

------------------------------------------------------------------------

# 5. Non-Goals

The MVP will NOT attempt to:

-   Replace expert catalog managers completely.
-   Guarantee information that cannot be supported by evidence.
-   Automatically invent missing specifications.
-   Scrape every possible website on the internet.
-   Build a universal product marketplace.
-   Implement a full ERP/PIM platform.
-   Generate synthetic product specifications.
-   Automatically approve low-confidence data without review.

------------------------------------------------------------------------

# 6. Target Users

## 6.1 Catalog Manager

Needs to:

-   Upload product files
-   Monitor enrichment progress
-   Review uncertain products
-   Correct AI output
-   Export final catalog

## 6.2 Data Analyst

Needs to:

-   Measure field-level accuracy
-   Compare model versions
-   Identify missing attributes
-   Analyze enrichment quality

## 6.3 Product Data Reviewer

Needs to:

-   Inspect evidence
-   Accept/reject AI suggestions
-   Edit attributes
-   Approve products

## 6.4 Technical Administrator

Needs to:

-   Configure AI providers
-   Manage reference data
-   Manage taxonomy/LOV/UOM rules
-   Monitor system health

------------------------------------------------------------------------

# 7. Core Product Workflow

``` text
Raw CSV Upload
      |
      v
Input Validation
      |
      v
Data Cleaning
      |
      v
Placeholder Removal
      |
      v
Product Understanding
      |
      v
Manufacturer / Brand Resolution
      |
      v
Category Classification
      |
      v
Taxonomy / LOV Retrieval
      |
      v
Evidence Retrieval
      |
      v
Attribute Extraction
      |
      v
Unit & Value Normalization
      |
      v
Rule Validation
      |
      v
Description Generation
      |
      v
Confidence Scoring
      |
      v
Human Review (when required)
      |
      v
Delivery Format Generation
      |
      v
CSV / Excel Export
```

------------------------------------------------------------------------

# 8. Product Principles

## 8.1 Evidence Over Guessing

If information cannot be supported, the system should return:

``` json
{
  "value": null,
  "confidence": 0,
  "needs_review": true
}
```

rather than hallucinating a value.

## 8.2 Deterministic Rules Before Generative AI

Use deterministic processing for:

-   Placeholder removal
-   Unit conversion
-   Exact master-data matching
-   Schema validation
-   Character limits
-   Required field checks

Use LLMs for:

-   Semantic classification
-   Information extraction
-   Description generation
-   Ambiguous entity resolution
-   Evidence interpretation

## 8.3 Category-Aware Enrichment

Different categories require different attributes.

Example:

### Dishwasher

-   Series
-   Wash cycles
-   Voltage
-   Amperage
-   Mounting type
-   Sound level
-   Material
-   Dimensions

### Abrasive Disc

-   Diameter
-   Thickness
-   Arbor size
-   Grit
-   Material
-   Application

The platform must dynamically load the appropriate schema.

## 8.4 Traceability

Every important AI-derived value should be traceable to:

-   Source
-   Evidence snippet or document
-   Extraction method
-   Model
-   Confidence
-   Validation result

------------------------------------------------------------------------

# 9. Functional Requirements

## FR-01: File Upload

The system shall allow users to upload:

-   CSV
-   XLSX

The MVP should primarily support CSV input.

### Acceptance Criteria

-   Invalid files are rejected.
-   Missing required columns are reported.
-   Duplicate rows are detected.
-   Upload receives a unique job ID.

------------------------------------------------------------------------

## FR-02: Input Schema Validation

The system shall validate expected raw fields:

``` text
Mfg_Part_Num
Part_Desc
E1_Brand
Unilog_Brand
DIB_Brand
Part_Manuf
```

Optional fields should not cause job failure.

------------------------------------------------------------------------

## FR-03: Data Cleaning

The system shall:

-   Trim whitespace
-   Normalize casing where appropriate
-   Detect empty strings
-   Detect placeholder values
-   Normalize punctuation
-   Preserve original values
-   Create a cleaned representation

Known placeholder examples include:

``` text
-- Unbranded --
-- No Unilog Brand --
-- No DIB Brand --
```

Placeholders must not be treated as real brand values.

------------------------------------------------------------------------

## FR-04: Product Identity Resolution

The system shall determine:

-   Manufacturer
-   Brand
-   Trade name
-   Manufacturer part number
-   Alternate part number where available

Resolution hierarchy:

``` text
Exact master-data match
        ↓
Normalized string match
        ↓
Manufacturer + MPN match
        ↓
Description-based evidence
        ↓
External/manufacturer source
        ↓
LLM-assisted resolution
        ↓
Human review
```

------------------------------------------------------------------------

## FR-05: Manufacturer vs Brand Separation

The system shall distinguish:

``` text
Manufacturer
Brand
Trade Name
Supplier / Distributor
```

A supplier/distributor must not automatically be treated as the
manufacturer.

------------------------------------------------------------------------

## FR-06: Product Classification

The system shall classify each product into:

``` text
Department
Class
Fine
Classpath
```

Classification must be category-aware and evidence-based.

Example:

``` text
Appliances
  >
Large Appliances
  >
Dishwashers
```

------------------------------------------------------------------------

## FR-07: Taxonomy Retrieval

After classification, the system shall retrieve:

-   Relevant attributes
-   Attribute definitions
-   Allowed values
-   Normalization rules
-   Filtering rules
-   Required/optional status

------------------------------------------------------------------------

## FR-08: Attribute Extraction

The system shall extract category-specific attributes.

Each attribute shall have:

``` json
{
  "label": "Voltage Rating",
  "value": "120",
  "uom": "V",
  "confidence": 0.98,
  "source": "manufacturer_document",
  "validated": true
}
```

The delivery layer shall map these attributes into:

``` text
ATTRIBUTE_LABEL 1
ATTRIBUTE_VALUE 1
ATTRIBUTE_UOM 1

...

ATTRIBUTE_LABEL 50
ATTRIBUTE_VALUE 50
ATTRIBUTE_UOM 50
```

------------------------------------------------------------------------

## FR-09: Controlled Vocabulary Validation

Values must be checked against approved LOV/reference values whenever
applicable.

Example:

``` text
Input:
Legs

Normalized:
Leg
```

If a value is not allowed:

``` text
status = needs_review
```

rather than silently inventing a new value.

------------------------------------------------------------------------

## FR-10: Unit Normalization

The system shall normalize units using the approved UOM standard.

Examples:

``` text
inches → in
inch → in
IN → in
```

Output should follow the approved UOM format.

Numeric value and UOM must be stored separately where the delivery
schema requires it.

------------------------------------------------------------------------

## FR-11: Fraction Normalization

Manufacturer values may contain fractional measurements.

The system shall support normalization such as:

``` text
1/2 → 0.5
50-1/4 → 50.25
```

while preserving the required display format when the delivery
specification requires it.

------------------------------------------------------------------------

## FR-12: Description Generation

The system shall generate multiple content formats:

``` text
MOBILE_DESC
INVOICE_DESC
SHORT_DESC
LONG_DESC1
RETAIL_DESC
MARKETING_DESCRIPTION
```

Each format must have its own rules and character limits.

Descriptions must be generated from validated product facts rather than
unsupported LLM assumptions.

------------------------------------------------------------------------

## FR-13: Feature Generation

The system shall support:

``` text
ITEM_FEATURES_1
...
ITEM_FEATURES_20
```

Features must be based on available product evidence.

------------------------------------------------------------------------

## FR-14: Technical Metadata

The system shall support:

``` text
UPC
EAN
GTIN
UNSPSC
Warranty
List Price
Selling Qty
Selling UOM
Standard Packaging Information
```

Missing information should remain empty/null.

------------------------------------------------------------------------

## FR-15: Physical Measurements

The system shall support:

``` text
LENGTH
LENGTH_UOM
HEIGHT
HEIGHT_UOM
WIDTH
WIDTH_UOM
WEIGHT
WEIGHT_UOM
VOLUME
VOLUME_UOM
```

------------------------------------------------------------------------

## FR-16: Digital Assets

The system shall support:

``` text
Product Image
Alternate Image 1-4
SDS
SDS_1
Warranty Information
Catalog
Specification Sheet
Instruction/Installation Manual
Service Manual
Owners/User Manual
Line Drawing
MTR
RoHS
Full Engineering Drawing
Energy Star Guide
Technical Bulletin
Submittal
Compatibility Chart
Size Chart
Product Label/Insert
Video Link
Video Link 1
```

------------------------------------------------------------------------

## FR-17: Evidence Collection

The system shall maintain source URLs such as:

``` text
MFR URL
Ref URL 1
Ref URL 2
Ref URL 3
Ref URL 4
Ref URL 5
```

Priority should be:

``` text
Manufacturer website
Manufacturer documentation
Official technical document
Approved reference
Other reliable source
```

Marketplace/distributor sources should not override approved
manufacturer evidence when the challenge rules prohibit them.

------------------------------------------------------------------------

## FR-18: Confidence Scoring

Confidence should be calculated at field level.

Suggested model:

``` text
Exact master-data match       = 0.98+
Trusted manufacturer source   = 0.95+
Strong document evidence      = 0.90+
Multiple consistent sources   = 0.90+
LLM semantic inference       = 0.70-0.85
Weak inference               = <0.70
No evidence                  = 0
```

These are initial engineering thresholds and should be calibrated during
evaluation.

------------------------------------------------------------------------

## FR-19: Human Review

The system shall flag records when:

-   Brand conflict exists
-   Manufacturer conflict exists
-   Required attribute is missing
-   Value is outside LOV
-   Source evidence conflicts
-   Confidence is below threshold
-   Classification is uncertain
-   Product is potentially discontinued
-   Manufacturer and brand appear inconsistent

------------------------------------------------------------------------

## FR-20: Export

The system shall export:

1.  Final Delivery CSV
2.  Review Report
3.  Validation Report
4.  Processing Metrics
5.  Optional Evidence Report

The delivery export must preserve the required 252-column schema.

------------------------------------------------------------------------

# 10. Expected Delivery Schema

The supplied expected delivery format contains **252 columns**.

Major groups:

## A. Source / Reference

``` text
MFR URL
Ref URL 1-5
```

## B. Product Identity

``` text
PART_NUMBER
SKU - MY_PART_NUMBER
Mfg_Part_Num
Part_Desc
E1_Brand
Unilog_Brand
DIB_Brand
Part_Manuf
MANUFACTURER_NAME
BRAND_NAME
TRADE_NAME
MANUFACTURER_PART_NUMBER
ALTERNATE_PART_NUMBER
```

## C. Classification

``` text
Dept
Class
Fine
Classpath
```

## D. Content

``` text
MOBILE_DESC
INVOICE_DESC
SHORT_DESC
LONG_DESC1
RETAIL_DESC
MARKETING_DESCRIPTION
```

## E. Features

``` text
ITEM_FEATURES_1 ... ITEM_FEATURES_20
```

## F. General Product Fields

``` text
With
Standard/Approvals
Prop 65
Application
Includes
Product Name
```

## G. Category Attributes

``` text
ATTRIBUTE_LABEL 1-50
ATTRIBUTE_VALUE 1-50
ATTRIBUTE_UOM 1-50
```

## H. Identifiers / Commercial Data

``` text
UPC
EAN
GTIN
UNSPSC
Warranty
List Price
Selling Qty
Selling UOM
Standard Packaging Information
```

## I. Physical Dimensions

``` text
LENGTH
LENGTH_UOM
HEIGHT
HEIGHT_UOM
WIDTH
WIDTH_UOM
WEIGHT
WEIGHT_UOM
VOLUME
VOLUME_UOM
```

## J. Digital Assets and Documents

``` text
Product Image
Alternate Image 1-4
SDS
Warranty Information
Catalog
Specification Sheet
Instruction/Installation Manual
Service Manual
Owners/User Manual
Line Drawing
MTR
RoHS
Full Engineering Drawing
Energy Star Guide
Technical Bulletin
Submittal
Compatibility Chart
Size Chart
Product Label/Insert
Video Link
Video Link 1
```

## K. Status / Metadata

``` text
Country Of Origin
Discontinued
Actual Image (Yes/No)
```

------------------------------------------------------------------------

# 11. AI Agent Architecture

The system should use specialized agents rather than one giant prompt.

## Agent 1: Product Analyzer

Input:

``` text
Raw product record
```

Output:

``` json
{
  "mpn": "...",
  "product_type": "...",
  "keywords": ["..."],
  "candidate_brands": ["..."],
  "candidate_manufacturers": ["..."]
}
```

------------------------------------------------------------------------

## Agent 2: Brand / Manufacturer Resolver

Responsibilities:

-   Match manufacturer
-   Match brand
-   Detect supplier/manufacturer ambiguity
-   Use master data
-   Return evidence and confidence

------------------------------------------------------------------------

## Agent 3: Classification Agent

Responsibilities:

-   Determine Dept
-   Class
-   Fine
-   Classpath

Output must match allowed taxonomy.

------------------------------------------------------------------------

## Agent 4: Attribute Extraction Agent

Responsibilities:

-   Identify relevant category attributes
-   Extract values from evidence
-   Return structured JSON
-   Never fabricate missing values

------------------------------------------------------------------------

## Agent 5: Research / Evidence Agent

Responsibilities:

-   Retrieve manufacturer documentation
-   Find specification sheets
-   Locate official product pages
-   Collect evidence
-   Rank sources

------------------------------------------------------------------------

## Agent 6: Normalization Agent

Responsibilities:

-   Normalize units
-   Normalize casing
-   Normalize fractions
-   Normalize terminology
-   Map values to LOV

------------------------------------------------------------------------

## Agent 7: Validation Agent

Responsibilities:

-   Schema validation
-   LOV validation
-   UOM validation
-   Character limits
-   Required fields
-   Cross-field consistency
-   Source consistency

------------------------------------------------------------------------

## Agent 8: Description Agent

Responsibilities:

Generate:

-   Mobile description
-   Invoice description
-   Short description
-   Long description
-   Retail description
-   Marketing description
-   Features

Only validated facts may be used.

------------------------------------------------------------------------

## Agent 9: Confidence / Review Agent

Responsibilities:

-   Aggregate field confidence
-   Detect conflicts
-   Assign review status

Possible statuses:

``` text
AUTO_APPROVED
REVIEW_REQUIRED
FAILED
```

------------------------------------------------------------------------

# 12. RAG Architecture

Reference documents should be indexed into a vector database.

## Knowledge Sources

``` text
Internal content guidelines
UOM standards
Manufacturer / brand master data
LOV
Taxonomy
Category specifications
Reference documentation
```

## RAG Flow

``` text
Product
   ↓
Identify category
   ↓
Generate retrieval query
   ↓
Retrieve relevant rules
   ↓
Retrieve evidence
   ↓
Provide context to LLM
   ↓
Structured extraction
```

The system should store metadata with each chunk:

``` json
{
  "source": "UOM_MASTER",
  "category": "measurement",
  "attribute": "length",
  "document": "...",
  "version": "..."
}
```

------------------------------------------------------------------------

# 13. Data Model

## ProductInput

``` json
{
  "id": "string",
  "mfg_part_num": "string",
  "part_desc": "string",
  "e1_brand": "string|null",
  "unilog_brand": "string|null",
  "dib_brand": "string|null",
  "part_manuf": "string|null"
}
```

## EnrichedProduct

``` json
{
  "identity": {},
  "classification": {},
  "descriptions": {},
  "features": [],
  "attributes": [],
  "identifiers": {},
  "dimensions": {},
  "assets": {},
  "sources": [],
  "confidence": {},
  "validation": {},
  "review": {}
}
```

## Attribute

``` json
{
  "label": "Voltage Rating",
  "value": "120",
  "uom": "V",
  "source": "manufacturer_document",
  "evidence": "...",
  "confidence": 0.98,
  "validated": true
}
```

------------------------------------------------------------------------

# 14. Processing Job Model

Each upload creates a processing job.

``` json
{
  "job_id": "JOB-2026-001",
  "filename": "products.csv",
  "total_records": 1000,
  "processed": 740,
  "successful": 690,
  "review_required": 50,
  "failed": 0,
  "status": "PROCESSING"
}
```

Statuses:

``` text
QUEUED
PROCESSING
COMPLETED
PARTIAL
FAILED
```

------------------------------------------------------------------------

# 15. API Requirements

## POST /api/v1/upload

Upload raw CSV.

Response:

``` json
{
  "job_id": "JOB-123",
  "status": "QUEUED"
}
```

## POST /api/v1/jobs/{job_id}/process

Start processing.

## GET /api/v1/jobs/{job_id}

Return job status.

## GET /api/v1/jobs/{job_id}/products

Return enriched products.

## GET /api/v1/products/{product_id}

Return complete product record.

## GET /api/v1/products/{product_id}/evidence

Return sources and evidence.

## PATCH /api/v1/products/{product_id}

Allow reviewer edits.

## POST /api/v1/products/{product_id}/approve

Approve product.

## POST /api/v1/products/{product_id}/reject

Reject product.

## GET /api/v1/jobs/{job_id}/export

Download final delivery file.

## GET /api/v1/metrics/{job_id}

Return quality metrics.

------------------------------------------------------------------------

# 16. Frontend Requirements

## Page 1: Dashboard

Display:

``` text
Total Products
Processed
Approved
Needs Review
Failed
Average Confidence
Validation Accuracy
Attribute Coverage
```

Charts:

-   Products by category
-   Confidence distribution
-   Review rate
-   Validation errors
-   Attribute completeness

------------------------------------------------------------------------

## Page 2: Upload

Components:

``` text
Drag & Drop CSV
File validation
Column preview
Record count
Start processing
```

------------------------------------------------------------------------

## Page 3: Processing Monitor

Show:

``` text
Upload
Cleaning
Classification
Research
Extraction
Normalization
Validation
Description
Export
```

Progress bar:

``` text
74%
740 / 1000
```

------------------------------------------------------------------------

## Page 4: Product Review

Display:

### Raw Data

``` text
Mfg Part Number
Part Description
Brand
Manufacturer
```

### AI Result

``` text
Manufacturer
Brand
Category
Attributes
Descriptions
```

### Evidence

``` text
Source URL
Document
Evidence snippet
```

### Actions

``` text
Approve
Edit
Reject
Send for Reprocessing
```

------------------------------------------------------------------------

## Page 5: Product Detail

Show complete enriched product record.

Tabs:

``` text
Overview
Attributes
Descriptions
Sources
Documents
Validation
Audit Log
```

------------------------------------------------------------------------

## Page 6: Evaluation

Display:

``` text
Field Accuracy
Attribute Accuracy
Classification Accuracy
Brand Accuracy
UOM Compliance
LOV Compliance
Description Compliance
```

------------------------------------------------------------------------

# 17. Human-in-the-Loop Workflow

``` text
AI generates result
       ↓
Confidence check
       ↓
     > threshold?
      /       \
    YES        NO
     |          |
 Auto approve  Human review
                |
             Edit/Approve
                |
             Final output
```

The reviewer should see the reason for the review flag.

Example:

``` text
⚠ Brand conflict

E1 Brand:
Unbranded

DIB Brand:
No DIB Brand

Detected evidence:
FRIGIDAIRE

Confidence:
0.81

Action:
Review required
```

------------------------------------------------------------------------

# 18. Validation Framework

## Field Validation

Check:

-   Data type
-   Length
-   Required/optional
-   Allowed values
-   UOM
-   Pattern

## Cross-Field Validation

Examples:

``` text
If LENGTH exists:
LENGTH_UOM must exist

If ATTRIBUTE_VALUE exists:
ATTRIBUTE_LABEL should exist

If manufacturer exists:
manufacturer should be valid master value
```

## Content Validation

Check:

-   Character limit
-   Capitalization
-   Brand spelling
-   Duplicate words
-   Unsupported claims
-   Empty descriptions

------------------------------------------------------------------------

# 19. Evaluation Metrics

The project must provide measurable performance.

## 19.1 Field Accuracy

``` text
Correct fields / evaluated fields × 100
```

## 19.2 Attribute Accuracy

``` text
Correct attribute values / evaluated attributes × 100
```

## 19.3 Classification Accuracy

``` text
Correct classifications / evaluated products × 100
```

## 19.4 Brand Accuracy

``` text
Correct brands / evaluated products × 100
```

## 19.5 LOV Compliance

``` text
Valid LOV values / generated values × 100
```

## 19.6 UOM Compliance

``` text
Approved UOM values / generated UOM values × 100
```

## 19.7 Completeness

``` text
Populated valid fields / expected applicable fields × 100
```

## 19.8 Review Rate

``` text
Human review records / total records × 100
```

## 19.9 Hallucination Rate

``` text
Unsupported generated facts / evaluated generated facts × 100
```

Target:

``` text
As close to 0% as possible
```

------------------------------------------------------------------------

# 20. MVP Success Criteria

The hackathon MVP is successful if it can:

1.  Accept the provided raw dataset.
2.  Process at least 50-100 products reliably.
3.  Demonstrate one category end-to-end with high quality.
4.  Produce the expected delivery schema.
5.  Populate category-specific attributes.
6.  Normalize units.
7.  Validate controlled vocabulary values.
8.  Generate multiple descriptions.
9.  Show evidence and confidence.
10. Flag uncertain records.
11. Export a valid final CSV.
12. Demonstrate scalability toward 1,000 products.

------------------------------------------------------------------------

# 21. Recommended MVP Category

Start with:

> **Built-In Dishwashers**

Reason:

-   The expected delivery examples provide a clear reference.
-   The category has rich but manageable attributes.
-   It demonstrates classification, extraction, normalization and
    description generation.
-   The output is easy for judges to visually understand.

After the pipeline works, add a second category such as fittings or
abrasives to demonstrate generalization.

------------------------------------------------------------------------

# 22. Technology Stack

## Backend

``` text
Python 3.11+
FastAPI
Pydantic
Pandas
OpenPyXL
```

## AI / Agent Framework

``` text
LangChain
LangGraph
Gemini or another structured-output LLM
```

## RAG

``` text
ChromaDB
Embedding model
```

## Database

MVP:

``` text
SQLite
```

Scalable version:

``` text
PostgreSQL
```

## Frontend

``` text
React
TypeScript
Vite
Tailwind CSS
Recharts
```

## Background Processing

MVP:

``` text
FastAPI BackgroundTasks
```

Scalable:

``` text
Celery / Redis
```

## Deployment

``` text
Docker
Render / Railway / AWS
```

------------------------------------------------------------------------

# 23. Security Requirements

The platform shall:

-   Validate uploaded files.
-   Restrict file size.
-   Sanitize file names.
-   Avoid exposing API keys.
-   Store secrets in environment variables.
-   Validate URLs.
-   Prevent arbitrary code execution from uploaded files.
-   Limit external requests.
-   Log model/API errors without exposing secrets.
-   Provide role-based access if multi-user deployment is implemented.

------------------------------------------------------------------------

# 24. Observability

Every enrichment request should log:

``` text
job_id
product_id
agent
model
prompt version
timestamp
input tokens
output tokens
latency
confidence
validation result
review result
```

This enables debugging and model comparison.

------------------------------------------------------------------------

# 25. Cost Optimization

The system should minimize unnecessary LLM calls.

Recommended strategy:

``` text
Exact lookup
   ↓
Rule-based extraction
   ↓
Existing cache
   ↓
RAG
   ↓
LLM
   ↓
Human review
```

Do not call an LLM when a deterministic lookup can solve the problem.

Cache repeated:

-   Manufacturer lookups
-   Brand matches
-   Category rules
-   UOM conversions
-   Product research results

------------------------------------------------------------------------

# 26. Error Handling

## Invalid CSV

Return:

``` text
Invalid file format
```

## Missing columns

Return:

``` text
Missing required fields:
Part_Desc
Mfg_Part_Num
```

## LLM failure

Retry with controlled exponential backoff.

## External source unavailable

Mark:

``` text
SOURCE_UNAVAILABLE
```

and continue if enough evidence exists.

## Validation failure

Do not silently export the value as approved.

Set:

``` text
REVIEW_REQUIRED
```

------------------------------------------------------------------------

# 27. Auditability

Every manual change should be recorded.

Example:

``` json
{
  "product_id": "PDSH4816AF",
  "field": "BRAND_NAME",
  "old_value": "FRIGIDAIRE",
  "new_value": "FRIGIDAIRE®",
  "changed_by": "reviewer",
  "timestamp": "..."
}
```

------------------------------------------------------------------------

# 28. Roadmap

## Phase 0 --- Understanding

-   Study raw input
-   Study expected delivery format
-   Understand reference documents
-   Define schema

## Phase 1 --- Data Pipeline

-   CSV ingestion
-   Cleaning
-   Placeholder removal
-   Validation
-   Output schema

## Phase 2 --- Reference Intelligence

-   Manufacturer master
-   Brand master
-   LOV
-   UOM
-   Taxonomy

## Phase 3 --- AI Enrichment

-   Classification agent
-   Attribute extraction
-   Description generation
-   Evidence retrieval

## Phase 4 --- Validation

-   LOV validation
-   UOM validation
-   Schema validation
-   Confidence scoring

## Phase 5 --- Dashboard

-   Upload
-   Processing monitor
-   Review
-   Metrics
-   Export

## Phase 6 --- Scaling

-   Batch processing
-   Async jobs
-   Caching
-   Multi-category support

------------------------------------------------------------------------

# 29. Hackathon Demo Flow

The demo should take approximately 5-7 minutes.

## Step 1

Upload:

``` text
Unihack Sample Dataset - Input.csv
```

## Step 2

Show raw product:

``` text
PDSH4816AF Dishwasher SS
```

## Step 3

Click:

``` text
Enrich Product
```

## Step 4

Show live pipeline:

``` text
✓ Cleaning
✓ Product identification
✓ Brand resolution
✓ Classification
✓ RAG retrieval
✓ Attribute extraction
✓ UOM normalization
✓ Validation
✓ Description generation
✓ Confidence scoring
```

## Step 5

Show final product:

``` text
FRIGIDAIRE Professional Series Dishwasher
```

with attributes and descriptions.

## Step 6

Show evidence:

``` text
Manufacturer source
Specification document
```

## Step 7

Show confidence:

``` text
Brand        98%
Category     99%
Voltage      97%
Sound Level  96%
```

## Step 8

Show one intentionally uncertain product:

``` text
⚠ Needs Human Review
```

This demonstrates responsible AI.

## Step 9

Export:

``` text
delivery_output.csv
```

------------------------------------------------------------------------

# 30. Competitive Differentiators

The solution should be positioned around five differentiators:

### 1. Evidence-First AI

Every important value can be traced to evidence.

### 2. Category-Aware Intelligence

The system dynamically changes attribute schemas by product category.

### 3. Controlled Generation

The LLM cannot freely invent LOV values or units.

### 4. Human-in-the-Loop

Uncertain records are routed to reviewers.

### 5. Production-Oriented Output

The result is not a chatbot response; it is a structured delivery file
compatible with catalog workflows.

------------------------------------------------------------------------

# 31. Risks and Mitigation

  Risk                     Impact   Mitigation
  ------------------------ -------- -------------------------------------
  LLM hallucination        High     Evidence + validation + confidence
  Incorrect brand          High     Master data + manufacturer evidence
  Wrong category           High     Taxonomy retrieval + validation
  Invalid UOM              Medium   UOM master
  Missing data             Medium   Human review
  API failure              Medium   Retry + fallback
  High LLM cost            Medium   Cache + deterministic rules
  Slow processing          Medium   Async batch processing
  Bad source               High     Source ranking
  Output schema mismatch   High     Strict Pydantic/schema validation

------------------------------------------------------------------------

# 32. Acceptance Criteria

The product will be considered MVP-complete when:

-   [ ] CSV upload works.
-   [ ] Raw input is validated.
-   [ ] Placeholder values are removed from reasoning.
-   [ ] Product identity is resolved.
-   [ ] Manufacturer and brand are separated correctly.
-   [ ] Product is classified.
-   [ ] Category-specific attributes are retrieved.
-   [ ] Attributes are extracted in structured JSON.
-   [ ] Units are normalized.
-   [ ] LOV values are validated.
-   [ ] Descriptions are generated according to field rules.
-   [ ] Evidence URLs are retained.
-   [ ] Confidence scores are calculated.
-   [ ] Low-confidence fields trigger review.
-   [ ] Human reviewer can edit and approve.
-   [ ] Final output matches the 252-column delivery schema.
-   [ ] Evaluation metrics are displayed.
-   [ ] At least one category is demonstrated end-to-end.
-   [ ] The system can process a batch rather than only one product.

------------------------------------------------------------------------

# 33. Definition of Done

A product record is considered complete only when:

``` text
Identity resolved
        AND
Classification valid
        AND
Attributes validated
        AND
UOM valid
        AND
Descriptions compliant
        AND
Evidence available where required
        AND
No unresolved high-severity validation errors
        AND
Confidence above approval threshold
```

Otherwise:

``` text
REVIEW_REQUIRED
```

------------------------------------------------------------------------

# 34. Final Product Architecture

``` text
                    ┌──────────────────────┐
                    │      React UI        │
                    │ Dashboard / Review   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │       FastAPI        │
                    │   REST API Layer     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │  Enrichment Pipeline │
                    └──────────┬───────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
   ┌────────────┐      ┌──────────────┐      ┌────────────┐
   │ Data       │      │ AI Agents    │      │ Reference  │
   │ Processing │      │              │      │ Data       │
   └────────────┘      └──────┬───────┘      └──────┬─────┘
                              │                     │
                    ┌─────────┼─────────┐           │
                    ▼         ▼         ▼           ▼
                 Classify  Extract   Generate     LOV/UOM/
                 Resolve   Attributes Content      Master
                    │         │         │            │
                    └─────────┼─────────┘            │
                              ▼                      │
                       ┌──────────────┐              │
                       │     RAG      │◄─────────────┘
                       │ Vector Store │
                       └──────┬───────┘
                              │
                              ▼
                       ┌──────────────┐
                       │ Validation   │
                       │ + Confidence │
                       └──────┬───────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
             AUTO APPROVED       HUMAN REVIEW
                    │                   │
                    └─────────┬─────────┘
                              ▼
                       ┌──────────────┐
                       │ Final 252-   │
                       │ Column CSV   │
                       └──────────────┘
```

------------------------------------------------------------------------

# 35. Recommended Team Roles

For a 3-4 member hackathon team:

## Member 1 --- AI / Agents

-   LLM integration
-   LangGraph
-   Prompts
-   Structured extraction
-   RAG

## Member 2 --- Backend / Data

-   FastAPI
-   Pandas
-   Data pipeline
-   Validation
-   Export

## Member 3 --- Frontend

-   React
-   Dashboard
-   Review interface
-   Charts

## Member 4 --- Research / Evaluation

-   Reference data
-   LOV/UOM mapping
-   Testing
-   Metrics
-   Presentation

For a solo developer, build in this order:

``` text
Data pipeline
→ Schema
→ One category
→ Attribute extraction
→ Validation
→ RAG
→ Dashboard
→ Scaling
```

------------------------------------------------------------------------

# 36. One-Line Pitch

> **"UniHack Product Intelligence Engine is an evidence-driven Agentic
> AI platform that transforms messy industrial catalog data into
> structured, standardized, validated and commerce-ready product
> intelligence with confidence scoring and human-in-the-loop review."**

------------------------------------------------------------------------

# 37. Short Hackathon Pitch

Industrial distributors receive product data in messy, incomplete and
inconsistent formats. Our solution uses Agentic AI, RAG, master-data
matching and deterministic validation to transform a small raw product
record into a complete, standardized product profile containing
classification, attributes, descriptions, normalized units, digital
assets and source evidence. Unlike a generic LLM, our system does not
blindly generate information: every important field is validated against
controlled vocabularies and trusted sources, with low-confidence results
routed to human reviewers. The final output is automatically converted
into the required 252-column delivery format and can scale to large
product catalogs.

------------------------------------------------------------------------

# 38. Future Scope

Future versions can add:

-   Vision-language models for product images
-   OCR for specification sheets
-   Automated PDF extraction
-   Knowledge graphs
-   Multi-language product descriptions
-   Supplier portal
-   Continuous learning from reviewer corrections
-   Model comparison and A/B testing
-   Automatic duplicate product detection
-   Product similarity search
-   API integration with PIM/ERP/e-commerce systems
-   Real-time enrichment
-   Active learning
-   Category auto-discovery

------------------------------------------------------------------------

# 39. Final Recommendation

Do NOT start by trying to enrich all 1,000 products.

Build one complete vertical slice:

``` text
Input
  ↓
Dishwasher Classification
  ↓
Brand/Manufacturer Resolution
  ↓
Evidence Retrieval
  ↓
Attribute Extraction
  ↓
UOM + LOV Normalization
  ↓
Validation
  ↓
Descriptions
  ↓
Confidence
  ↓
Human Review
  ↓
252-column Export
```

Once this works reliably, generalize the same architecture to additional
categories.

The strongest hackathon story is not:

> "We used an LLM to generate product data."

It is:

> **"We built a governed Agentic AI enrichment pipeline that produces
> evidence-backed, schema-compliant and validated product intelligence
> at scale."**
