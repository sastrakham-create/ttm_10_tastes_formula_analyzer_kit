"""
TTMFormulaAnalyzer (Python)
เครื่องยนต์วิเคราะห์ตำรับยาไทยตามหลักกลไกการออกฤทธิ์ของรสยา ๑๐ และ ๑๒ กองพิกัดสมุฏฐาน
ใช้งานได้ทั้งแบบ Import module และ CLI
"""

import json
from pathlib import Path
from typing import Any, Dict, List, Optional

PART_POTENCY_WEIGHT = {
    "ราก": 1.25,
    "ราก/เหง้า": 1.20,
    "ราก/หัว": 1.20,
    "หัว/เหง้า": 1.18,
    "แก่น": 1.15,
    "แก่น/ยาง": 1.15,
    "เปลือกต้น": 1.10,
    "กระพี้": 1.05,
    "เถา/ลำต้น": 1.02,
    "ทั้งต้น": 1.00,
    "ใบแก่": 1.00,
    "ใบอ่อน": 0.92,
    "ดอกแก่": 1.00,
    "ดอกอ่อน": 0.92,
    "ลูกแก่": 1.05,
    "เมล็ด/ลูกแก่": 1.05,
    "ลูกอ่อน": 0.95,
    "ยาง": 1.15,
    "ธาตุวัตถุ": 1.10,
    "น้ำกระสาย/วัตถุธาตุ": 0.95,
    "น้ำกระสาย/ลูกแก่": 1.00,
}


class TTMFormulaAnalyzer:
    def __init__(self, db_path: str = "ttm_10_tastes_formula_analysis_db.json"):
        with open(db_path, "r", encoding="utf-8") as f:
            self.db = json.load(f)
        self.taste_map = {t["id"]: t for t in self.db["tastes_10_matrix"]}
        self.grid_map = {g["id"]: g for g in self.db["somutthan_12_grid"]}

    def get_part_factor(self, part_name: str, use_potency_weight: bool = True) -> float:
        if not use_potency_weight:
            return 1.0
        return PART_POTENCY_WEIGHT.get(part_name, 1.0)

    def analyze(self, formula_input: Dict[str, Any]) -> Dict[str, Any]:
        ingredients = [
            i for i in formula_input.get("ingredients", [])
            if float(i.get("weight_grams", 0)) > 0
        ]
        patient = formula_input.get("patient_context", {})
        options = formula_input.get("options", {})
        use_potency = options.get("use_potency_weight", True)
        include_secondary = options.get("include_secondary_taste", True)

        if not ingredients:
            return {"error": "กรุณาเพิ่มสมุนไพรอย่างน้อย 1 ชนิดที่มีน้ำหนักมากกว่า 0 กรัม"}

        total_weight = 0.0
        total_eff_weight = 0.0
        weighted_thermal_sum = 0.0

        taste_weights = {t["id"]: 0.0 for t in self.db["tastes_10_matrix"]}
        grid_weights = {g["id"]: 0.0 for g in self.db["somutthan_12_grid"]}
        phase_weights = {"chati": 0.0, "chalana": 0.0, "phinna": 0.0}

        present_primary = set()
        present_all = set()

        for item in ingredients:
            w = float(item["weight_grams"])
            factor = self.get_part_factor(item.get("plant_part", ""), use_potency)
            eff_w = w * factor

            total_weight += w
            total_eff_weight += eff_w

            p_id = item.get("primary_taste_id")
            p_taste = self.taste_map.get(p_id)
            sec_ids = [sid for sid in item.get("secondary_taste_ids", []) if sid in self.taste_map]

            if p_taste:
                present_primary.add(p_id)
                present_all.add(p_id)
                if include_secondary and sec_ids:
                    p_share = eff_w * 0.75
                    s_share = (eff_w * 0.25) / len(sec_ids)
                    taste_weights[p_id] += p_share
                    weighted_thermal_sum += p_share * p_taste["thermal_score"]
                    for sid in sec_ids:
                        present_all.add(sid)
                        taste_weights[sid] += s_share
                        weighted_thermal_sum += s_share * self.taste_map[sid]["thermal_score"]
                else:
                    taste_weights[p_id] += eff_w
                    weighted_thermal_sum += eff_w * p_taste["thermal_score"]

            target_grids = [gid for gid in item.get("target_grid_ids", []) if gid in self.grid_map]
            if not target_grids and p_taste:
                target_grids = p_taste["somutthan_effects"]["primary_target_grids"]

            if target_grids:
                per_grid = eff_w / len(target_grids)
                for gid in target_grids:
                    grid_weights[gid] += per_grid
                    phase_weights[self.grid_map[gid]["phase"]] += per_grid

        thermal_index = round(weighted_thermal_sum / total_eff_weight, 2)
        if thermal_index <= -0.5:
            thermal_code = "cool"
            thermal_cat = "เย็นจัด" if thermal_index <= -1.4 else "เย็น"
            wind_dir = "อโธคมาวาตา > อุทธังคมาวาตา (ลมพัดลงเด่น ขับลงทวารล่าง)"
        elif thermal_index >= 0.5:
            thermal_code = "hot"
            thermal_cat = "ร้อนจัด / ไฟกรด" if thermal_index >= 1.8 else "ร้อน"
            wind_dir = "อุทธังคมาวาตา > อโธคมาวาตา (ลมพัดขึ้นเด่น กระจายออก)"
        else:
            thermal_code = "sukhuma"
            thermal_cat = "สุขุม (อุ่นพอดี)"
            wind_dir = "อุทธังคมาวาตา = อโธคมาวาตา (สมดุล)"

        taste_breakdown = sorted(
            [
                {
                    "id": t["id"],
                    "name_th": t["name_th"],
                    "thermal_property": t["thermal_property"],
                    "effective_weight": round(taste_weights[t["id"]], 2),
                    "percentage": round((taste_weights[t["id"]] / total_eff_weight) * 100, 1),
                }
                for t in self.db["tastes_10_matrix"]
            ],
            key=lambda x: x["effective_weight"],
            reverse=True,
        )

        total_grid_sum = sum(grid_weights.values()) or 1.0
        grid_breakdown = [
            {
                "id": g["id"],
                "name_th": g["name_th"],
                "tridosha": g["tridosha"],
                "phase": g["phase"],
                "phase_th": g["phase_th"],
                "effective_weight": round(grid_weights[g["id"]], 2),
                "percentage": round((grid_weights[g["id"]] / total_grid_sum) * 100, 1),
            }
            for g in self.db["somutthan_12_grid"]
        ]

        top_grids = sorted(
            [g for g in grid_breakdown if g["effective_weight"] > 0],
            key=lambda x: x["effective_weight"],
            reverse=True,
        )[:4]

        phase_pct = {
            k: round((v / total_grid_sum) * 100, 1) for k, v in phase_weights.items()
        }

        alerts = []
        recommendations = []

        # Red Flags check
        patient_rfs = patient.get("existing_red_flags", [])
        for tb in taste_breakdown:
            if tb["percentage"] >= 10:
                t_obj = self.taste_map[tb["id"]]
                matched = [
                    cf for cf in t_obj["contraindications_red_flags"]
                    if any(rf in cf or cf in rf for rf in patient_rfs)
                ]
                if matched:
                    alerts.append({
                        "severity": "high",
                        "type": "red_flag",
                        "title": f"ข้อควรระวัง / แสลงจาก {t_obj['name_th']} ({tb['percentage']}%)",
                        "detail": f"ผู้ป่วยมีภาวะที่แสลงกับ{t_obj['name_th']}: {', '.join(matched)}",
                    })

        # Counter-balancing checks
        if (taste_weights["oily"] / total_eff_weight) >= 0.25 and "pungent_hot" not in present_all:
            recommendations.append("กฎรสมัน: ควรแทรกสมุนไพรรสเผ็ดร้อน/ร้อนช่วยย่อย ป้องกันอพัทธปิตตะทำงานหนักและความร้อนแฝง")
        if "intoxicating_toxic" in present_primary:
            recommendations.append("กฎรสเมาเบื่อ: ควรผ่านการสะตุ/ประสะ และระวังในผู้ป่วยโรคหัวใจพิการหรือกำลังน้อย")
        if len(ingredients) == 1:
            recommendations.append("คัมภีร์เวชศึกษา: สมุนไพรเดี่ยวจัดเป็นอาหาร ไม่ใช่ยาตำรับ ระวังผลข้างเคียงข้ามธาตุหากใช้ต่อเนื่อง")
        if phase_pct["phinna"] < 10 and patient.get("condition_state") == "excess":
            recommendations.append("กฎภินนะก่อนชาติ: ภาวะธาตุกำเริบแต่ตัวยาด้านภินนะมีน้อย (<10%) อาจพิจารณาแทรกตัวยาระบาย/ขับปัสสาวะอ่อนๆ")

        if not recommendations:
            recommendations.append("โครงสร้างรสยาและกองพิกัดสมุฏฐานมีความสมดุลดี")

        return {
            "formula_name": formula_input.get("formula_name", "ตำรับยาไม่ระบุชื่อ"),
            "summary": {
                "ingredient_count": len(ingredients),
                "total_weight_grams": round(total_weight, 2),
                "total_effective_weight": round(total_eff_weight, 2),
                "weighted_thermal_index": thermal_index,
                "thermal_code": thermal_code,
                "thermal_category": thermal_cat,
                "wind_direction_th": wind_dir,
                "dominant_taste": taste_breakdown[0],
                "phase_percentages": phase_pct,
                "top_target_grids": top_grids,
            },
            "taste_breakdown": taste_breakdown,
            "grid_12_heatmap": grid_breakdown,
            "alerts": alerts,
            "recommendations": recommendations,
        }


if __name__ == "__main__":
    analyzer = TTMFormulaAnalyzer("ttm_10_tastes_formula_analysis_db.json")
    sample = {
        "formula_name": "ทดสอบ: ยาประสะจันทน์แดง (ย่อส่วน)",
        "patient_context": {
            "age_group": "adulthood",
            "season": "summer",
            "skin_blood_type": "ผิวขาวเหลือง",
            "condition_state": "excess",
            "existing_red_flags": ["โรคหัวใจพิการ"],
        },
        "ingredients": [
            {"herb_name": "จันทน์แดง", "plant_part": "แก่น", "weight_grams": 32, "primary_taste_id": "bitter", "secondary_taste_ids": ["bland"], "target_grid_ids": ["pitta_chati", "vata_chati"]},
            {"herb_name": "เกสรบัวหลวง", "plant_part": "ดอกแก่", "weight_grams": 4, "primary_taste_id": "aromatic_cool", "secondary_taste_ids": ["astringent"], "target_grid_ids": ["vata_chati", "pitta_chati"]},
            {"herb_name": "ดอกมะลิ", "plant_part": "ดอกแก่", "weight_grams": 4, "primary_taste_id": "aromatic_cool", "secondary_taste_ids": [], "target_grid_ids": ["vata_chati"]},
            {"herb_name": "โกฐหัวบัว", "plant_part": "ราก/เหง้า", "weight_grams": 4, "primary_taste_id": "oily", "secondary_taste_ids": ["aromatic_cool"], "target_grid_ids": ["vata_phinna"]},
            {"herb_name": "ฝางเสน", "plant_part": "แก่น", "weight_grams": 4, "primary_taste_id": "astringent", "secondary_taste_ids": ["sweet"], "target_grid_ids": ["pitta_phinna"]},
        ],
    }
    res = analyzer.analyze(sample)
    print(json.dumps(res["summary"], ensure_ascii=False, indent=2))
    print("Alerts:", json.dumps(res["alerts"], ensure_ascii=False, indent=2))
