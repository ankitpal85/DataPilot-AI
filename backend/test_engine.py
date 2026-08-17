"""
Automated Pytest & Integration Verification Suite for DataPilot AI Engine
"""

import unittest
from backend.enrichment_engine import parse_raw_record, process_csv_dataset, generate_evaluation_report, DELIVERY_HEADERS
from backend.schemas import calculate_multi_factor_confidence


class TestDataPilotEngine(unittest.TestCase):

    def test_delivery_headers_count(self):
        """Verify delivery format has exactly 252 target headers."""
        self.assertEqual(len(DELIVERY_HEADERS), 252)

    def test_single_record_enrichment(self):
        """Test single record processing through 8 agents."""
        raw = {
            "Mfg_Part_Num": "PDSH4816AF",
            "Part_Desc": "PDSH4816AF Frigidaire Dishwasher SS - Display Only",
            "Part_Manuf": "Appliance Dealers Cooperative (APPDE)",
            "E1_Brand": "-- Unbranded --"
        }
        enriched = parse_raw_record(raw)
        
        # Verify Identity Agent resolution
        self.assertIn("Frigidaire", enriched["MANUFACTURER_NAME"])
        self.assertEqual(enriched["BRAND_NAME"], "Frigidaire Professional")
        
        # Verify Classification Agent
        self.assertIn("Built-In Dishwashers", enriched["Classpath"])
        self.assertEqual(enriched["UNSPSC"], "52141501")
        
        # Verify 50 Attribute Triplets structure
        self.assertIn("ATTRIBUTE_LABEL 1", enriched)
        self.assertIn("ATTRIBUTE_VALUE 1", enriched)
        self.assertIn("ATTRIBUTE_UOM 1", enriched)
        
        # Verify confidence score presence
        self.assertGreaterEqual(enriched["_confidence"], 0.0)
        self.assertLessEqual(enriched["_confidence"], 1.0)

    def test_multi_factor_confidence_formula(self):
        """Verify multi-factor confidence scoring logic."""
        score = calculate_multi_factor_confidence(
            evidence_quality=1.0,
            master_data_match=1.0,
            rule_compliance=1.0,
            field_completeness=1.0,
            llm_confidence=1.0
        )
        self.assertEqual(score, 1.0)

    def test_evaluation_report_generation(self):
        """Verify quality evaluation report contains all required metrics."""
        sample_csv = "Mfg_Part_Num,Part_Desc,Part_Manuf,E1_Brand\nPDSH4816AF,Dishwasher,Frigidaire,Frigidaire\n"
        records, stats = process_csv_dataset(sample_csv)
        report = generate_evaluation_report(records)
        
        self.assertIn("summary", report)
        self.assertIn("field_coverage_metrics", report)
        self.assertIn("agents_performance", report)
        self.assertEqual(report["summary"]["total_records_evaluated"], 1)


if __name__ == "__main__":
    unittest.main()
