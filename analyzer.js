/**
 * TTMFormulaAnalyzer - เครื่องยนต์วิเคราะห์ตำรับยาไทยตามหลักรสยา ๑๐ และ ๑๒ กองพิกัดสมุฏฐาน
 * อ้างอิงโครงสร้างฐานข้อมูลจาก window.TTM_DB (ttm_10_tastes_formula_analysis_db.json)
 */
(function (global) {
  "use strict";

  const PART_POTENCY_WEIGHT = {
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
    "น้ำกระสาย/ลูกแก่": 1.00
  };

  class TTMFormulaAnalyzer {
    constructor(db) {
      this.db = db || (typeof window !== "undefined" ? window.TTM_DB : null);
      if (!this.db) {
        throw new Error("TTM_DB not found. Load db.js or pass database object.");
      }
      this.tasteMap = {};
      this.db.tastes_10_matrix.forEach(t => { this.tasteMap[t.id] = t; });

      this.gridMap = {};
      this.db.somutthan_12_grid.forEach(g => { this.gridMap[g.id] = g; });
    }

    getPartFactor(partName, usePotencyWeight) {
      if (!usePotencyWeight) return 1.0;
      return PART_POTENCY_WEIGHT[partName] || 1.0;
    }

    /**
     * วิเคราะห์ตำรับยาทั้งระบบ (2D Analysis: สรรพคุณ + สมดุลสมุฏฐาน 7 มิติ)
     * @param {Object} input - { formula_name, patient_context, ingredients, options }
     */
    analyze(input) {
      const ingredients = (input.ingredients || []).filter(i => Number(i.weight_grams) > 0);
      const patient = input.patient_context || {};
      const options = Object.assign({ usePotencyWeight: true, includeSecondaryTaste: true }, input.options || {});

      if (ingredients.length === 0) {
        return { error: "กรุณาเพิ่มสมุนไพรอย่างน้อย 1 ชนิดที่มีน้ำหนักมากกว่า 0 กรัม" };
      }

      let totalWeight = 0;
      let totalEffectiveWeight = 0;
      let weightedThermalSum = 0;

      const tasteWeights = {};
      this.db.tastes_10_matrix.forEach(t => { tasteWeights[t.id] = 0; });

      const gridWeights = {};
      this.db.somutthan_12_grid.forEach(g => { gridWeights[g.id] = 0; });

      const phaseWeights = { chati: 0, chalana: 0, phinna: 0 };
      const tridoshaWeights = { pitta: 0, vata: 0, semha: 0, pathawi: 0 };

      const presentPrimaryTastes = new Set();
      const presentAllTastes = new Set();
      const herbNames = [];

      // 1. คำนวณน้ำหนักถ่วงดุล รสยา ฤทธิ์อุตุ และ 12 กองพิกัด
      ingredients.forEach(item => {
        const w = Number(item.weight_grams);
        const factor = this.getPartFactor(item.plant_part, options.usePotencyWeight);
        const effW = w * factor;

        totalWeight += w;
        totalEffectiveWeight += effW;
        herbNames.push(item.herb_name);

        const primaryTaste = this.tasteMap[item.primary_taste_id];
        const secIds = (item.secondary_taste_ids || []).filter(id => this.tasteMap[id]);

        if (primaryTaste) {
          presentPrimaryTastes.add(primaryTaste.id);
          presentAllTastes.add(primaryTaste.id);

          if (options.includeSecondaryTaste && secIds.length > 0) {
            const pShare = effW * 0.75;
            const sShare = (effW * 0.25) / secIds.length;
            tasteWeights[primaryTaste.id] += pShare;
            weightedThermalSum += pShare * primaryTaste.thermal_score;

            secIds.forEach(sid => {
              presentAllTastes.add(sid);
              tasteWeights[sid] += sShare;
              weightedThermalSum += sShare * this.tasteMap[sid].thermal_score;
            });
          } else {
            tasteWeights[primaryTaste.id] += effW;
            weightedThermalSum += effW * primaryTaste.thermal_score;
          }
        }

        // กระจายน้ำหนักลง 12 กองพิกัดสมุฏฐาน
        let targetGrids = (item.target_grid_ids || []).filter(gid => this.gridMap[gid]);
        if (targetGrids.length === 0 && primaryTaste) {
          targetGrids = primaryTaste.somutthan_effects.primary_target_grids || [];
        }
        if (targetGrids.length > 0) {
          const perGridW = effW / targetGrids.length;
          targetGrids.forEach(gid => {
            gridWeights[gid] += perGridW;
            const gObj = this.gridMap[gid];
            if (gObj) {
              phaseWeights[gObj.phase] += perGridW;
              tridoshaWeights[gObj.tridosha] += perGridW;
            }
          });
        }
      });

      // 2. ดัชนีความร้อน-เย็น (Weighted Thermal Index) และทิศทางลม
      const thermalIndex = Number((weightedThermalSum / totalEffectiveWeight).toFixed(2));
      let thermalCategory = "สุขุม (อุ่นพอดี)";
      let thermalCode = "sukhuma";
      let windDirectionTh = "อุทธังคมาวาตา = อโธคมาวาตา (สมดุล)";

      if (thermalIndex <= -0.5) {
        thermalCategory = thermalIndex <= -1.4 ? "เย็นจัด" : "เย็น";
        thermalCode = "cool";
        windDirectionTh = "อโธคมาวาตา > อุทธังคมาวาตา (ลมพัดลงเด่น ขับลงทวารล่าง)";
      } else if (thermalIndex >= 0.5) {
        thermalCategory = thermalIndex >= 1.8 ? "ร้อนจัด / ไฟกรด" : "ร้อน";
        thermalCode = "hot";
        windDirectionTh = "อุทธังคมาวาตา > อโธคมาวาตา (ลมพัดขึ้นเด่น กระจายออก)";
      }

      // 3. สรุปสัดส่วนรสยา 10
      const tasteBreakdown = this.db.tastes_10_matrix
        .map(t => ({
          id: t.id,
          name_th: t.name_th,
          thermal_property: t.thermal_property,
          thermal_score: t.thermal_score,
          effective_weight: Number(tasteWeights[t.id].toFixed(2)),
          percentage: Number(((tasteWeights[t.id] / totalEffectiveWeight) * 100).toFixed(1))
        }))
        .sort((a, b) => b.effective_weight - a.effective_weight);

      // 4. สรุปแผนที่ความครอบคลุม 12 กองพิกัดสมุฏฐาน
      const totalGridSum = Object.values(gridWeights).reduce((s, v) => s + v, 0) || 1;
      const gridBreakdown = this.db.somutthan_12_grid.map(g => ({
        id: g.id,
        name_th: g.name_th,
        tridosha: g.tridosha,
        phase: g.phase,
        phase_th: g.phase_th,
        effective_weight: Number(gridWeights[g.id].toFixed(2)),
        percentage: Number(((gridWeights[g.id] / totalGridSum) * 100).toFixed(1))
      }));

      const topGrids = [...gridBreakdown]
        .filter(g => g.effective_weight > 0)
        .sort((a, b) => b.effective_weight - a.effective_weight)
        .slice(0, 4);

      const phasePercentages = {
        chati: Number(((phaseWeights.chati / totalGridSum) * 100).toFixed(1)),
        chalana: Number(((phaseWeights.chalana / totalGridSum) * 100).toFixed(1)),
        phinna: Number(((phaseWeights.phinna / totalGridSum) * 100).toFixed(1))
      };

      // 5. ตรวจสอบความปลอดภัยและ Red Flags + ความสอดคล้อง 7 มิติ
      const alerts = [];
      const recommendations = [];

      // 5.1 ตรวจข้อห้าม (Red Flags) จากผู้ป่วย
      const patientRedFlags = patient.existing_red_flags || [];
      if (patientRedFlags.length > 0) {
        tasteBreakdown.filter(tb => tb.percentage >= 10).forEach(tb => {
          const tObj = this.tasteMap[tb.id];
          const matched = tObj.contraindications_red_flags.filter(cf =>
            patientRedFlags.some(rf => cf.includes(rf) || rf.includes(cf))
          );
          if (matched.length > 0) {
            alerts.push({
              severity: "high",
              type: "red_flag",
              title: `ข้อควรระวัง / แสลงจาก ${tObj.name_th} (${tb.percentage}%)`,
              detail: `ผู้ป่วยมีภาวะที่แสลงกับ${tObj.name_th}: ${matched.join(", ")}`
            });
          }
        });
      }

      // 5.2 ตรวจตามวัย (อายุสมุฏฐาน)
      if (patient.age_group === "childhood" && (tasteWeights["bitter"] / totalEffectiveWeight) > 0.35) {
        alerts.push({
          severity: "medium",
          type: "age_baseline",
          title: "ข้อควรระวังในปฐมวัย (แรกเกิด–16 ปี)",
          detail: "ตำรับมีสัดส่วนรสขมสูง (>35%) ซึ่งมีฤทธิ์เสมหะสมนะ (ลดธาตุน้ำ) อาจกระทบการเจริญเติบโตในวัยที่มีเสมหะเป็นเจ้าเรือน"
        });
      }
      if (patient.age_group === "adulthood" && presentPrimaryTastes.has("sour") && (presentPrimaryTastes.has("salty") || presentPrimaryTastes.has("astringent"))) {
        alerts.push({
          severity: "medium",
          type: "age_baseline",
          title: "ข้อควรระวังในมัชฌิมวัย (16–32 ปี)",
          detail: "คัมภีร์ธาตุวิวรณ์ระบุให้หย่อนลดรสเปรี้ยวฝาดและเปรี้ยวเค็มในมัชฌิมวัย เพราะปิตตะเป็นเจ้าเรือนอยู่แล้ว"
        });
      }
      if (patient.age_group === "elderly" && presentPrimaryTastes.has("bitter") && thermalCode === "hot") {
        alerts.push({
          severity: "medium",
          type: "age_baseline",
          title: "ข้อควรระวังในปัจฉิมวัย (32 ปีขึ้นไป)",
          detail: "รสขมร้อนหรือเค็มฝาดอาจกระตุ้นให้วาตะกำเริบในปัจฉิมวัย ควรประคองด้วยรสหอมเย็นหรือสุขุม"
        });
      }

      // 5.3 ตรวจตามฤดูกาล (อุตุสมุฏฐาน)
      if (patient.season === "summer" && thermalIndex >= 1.0) {
        alerts.push({
          severity: "medium",
          type: "season_baseline",
          title: "ฤทธิ์ตำรับสวนทางกับคิมหันตฤดู (ฤดูร้อน)",
          detail: "ฤดูร้อนธาตุไฟกำเริบง่าย ตำรับนี้มีดัชนีฤทธิ์ร้อนสูง (" + thermalIndex + ") ควรระวังกำเดากำเริบ"
        });
      }
      if (patient.season === "rainy" && thermalIndex <= -1.2) {
        alerts.push({
          severity: "low",
          type: "season_baseline",
          title: "ฤทธิ์ตำรับเย็นจัดในช่วงวสันตฤดู (ฤดูฝน)",
          detail: "ฤดูฝนวาโยธาตุเย็นและเคร่งตึงง่าย ตำรับฤทธิ์เย็นจัดอาจทำให้ลมคั่งค้าง ท้องอืด หรือปลายมือเท้าเย็น"
        });
      }

      // 5.4 ตรวจตามโลหิตฉวี (สีผิว)
      if (patient.skin_blood_type === "ผิวดำแดง" && (tasteWeights["salty"] / totalEffectiveWeight) > 0.15) {
        alerts.push({
          severity: "medium",
          type: "blood_skin",
          title: "ข้อควรระวังตามโลหิตฉวี (ผิวดำแดง)",
          detail: "คนผิวดำแดงมีโลหิตรสเค็มเป็นทุนเดิม ใช้ยาได้ทุกรสยกเว้นรสเค็ม ควรลดสัดส่วนตัวยารสเค็ม"
        });
      }

      // 5.5 ตรวจตามไฟย่อยอาหาร (ปริณามัคคี 4)
      if (patient.digestive_fire === "วิสมธาตุ" && (tasteWeights["aromatic_cool"] / totalEffectiveWeight) > 0.35) {
        alerts.push({
          severity: "medium",
          type: "digestive_fire",
          title: "วิสมธาตุ (ลมจุกเสียด) แสลงรสหอมเย็นเด่น",
          detail: "รสหอมเย็นมีฤทธิ์เย็นลดกำลังไฟย่อยอาหาร ควรแทรกรสเผ็ดร้อนอย่างหยาบช่วยขับโอฬาริกวาตะ"
        });
      }
      if (patient.digestive_fire === "มันทธาตุ" && ((tasteWeights["sour"] + tasteWeights["aromatic_cool"]) / totalEffectiveWeight) > 0.35) {
        alerts.push({
          severity: "medium",
          type: "digestive_fire",
          title: "มันทธาตุ (ท้องเสีย/ลมป่วง) แสลงรสเปรี้ยวและหอมเย็น",
          detail: "รสเปรี้ยวกระตุ้นการบีบตัวของไส้ใหญ่ ส่วนรสหอมเย็นลดไฟย่อยอาหาร ควรพิจารณารสฝาดหรือรสร้อนประคอง"
        });
      }

      // 5.6 กฎตัวยาประกอบ (Counter-balancing rules)
      if ((tasteWeights["oily"] / totalEffectiveWeight) >= 0.25 && !presentAllTastes.has("pungent_hot")) {
        recommendations.push("กฎแก้ผลข้างเคียงรสมัน: ตำรับมีรสมันสูง (≥25%) ควรแทรกสมุนไพรรสเผ็ดร้อน/รสร้อนช่วยย่อย เพื่อไม่ให้อพัทธปิตตะทำงานหนักและเกิดความร้อนแฝง");
      }
      if (presentPrimaryTastes.has("intoxicating_toxic")) {
        recommendations.push("กฎรสเมาเบื่อ: ตรวจสอบว่าผ่านกรรมวิธีสะตุ/ประสะลดฤทธิ์แล้ว และประเมินกำลังผู้ป่วย โดยเฉพาะหทัยรูป (หัวใจ) และตับ");
        if (presentAllTastes.has("bitter") && !presentAllTastes.has("pungent_hot")) {
          recommendations.push("กฎเมาเบื่อ+ขม (กลุ่มกัญชา): แนะนำแทรกสมุนไพรรสเผ็ดร้อน (เช่น พริกไทย) ขับลมกองหยาบ และกระสายยารสหวาน (น้ำผึ้ง) รักษาไฟย่อยอาหารในไส้ใหญ่");
        }
      }
      if (ingredients.length === 1) {
        recommendations.push("คัมภีร์เวชศึกษา: สมุนไพรเพียงชนิดเดียวจัดเป็นเพียง 'อาหาร' ไม่ใช่ 'ยาตำรับ' หากใช้ต่อเนื่องควรระวังผลข้างเคียงข้ามธาตุ (เช่น ฟ้าทะลายโจรเดี่ยวทำให้ท้องอืด มือเท้าเย็น)");
      }
      if (phasePercentages.phinna < 10 && patient.condition_state === "excess") {
        recommendations.push("กฎภินนะก่อนชาติ (Clear Before Rebuild): ภาวะธาตุกำเริบแต่น้ำหนักตัวยาด้านภินนะ (ขับมูลธาตุ) มีน้อย (<10%) อาจพิจารณาแทรกตัวยาระบายหรือขับปัสสาวะอ่อนๆ เพื่อขับโรคเก่าออกก่อน");
      }
      if (patient.condition_state === "excess" && thermalIndex > 0.6) {
        alerts.push({
          severity: "medium",
          type: "polarity_mismatch",
          title: "ฤทธิ์รวมของตำรับค่อนไปทางร้อนในภาวะธาตุกำเริบ",
          detail: "ตรวจสอบว่าเป็นการใช้รสร้อนเพื่อกระทุ้งพิษ/ขับลมเย็น หรือควรปรับสัดส่วน (ยักยา) เพิ่มตัวยาฤทธิ์เย็น/สุขุม"
        });
      }
      if (patient.condition_state === "deficient" && thermalIndex < -0.6) {
        alerts.push({
          severity: "medium",
          type: "polarity_mismatch",
          title: "ฤทธิ์รวมของตำรับค่อนไปทางเย็นในภาวะธาตุหย่อน",
          detail: "ในภาวะธาตุหย่อน (เช่น ไฟธาตุหย่อน) ตำรับฤทธิ์เย็นอาจซ้ำเติมอาการ ควรพิจารณาเพิ่มตัวยาฤทธิ์ร้อนหรือหวานบำรุงชาติ"
        });
      }

      if (recommendations.length === 0) {
        recommendations.push("โครงสร้างรสยาและสัดส่วนกองพิกัดสมุฏฐานมีความสมดุลดี ไม่พบความขัดแย้งเชิงกลไกหลัก");
      }

      return {
        formula_name: input.formula_name || "ตำรับยาไม่ระบุชื่อ",
        summary: {
          ingredient_count: ingredients.length,
          total_weight_grams: Number(totalWeight.toFixed(2)),
          total_effective_weight: Number(totalEffectiveWeight.toFixed(2)),
          weighted_thermal_index: thermalIndex,
          thermal_code: thermalCode,
          thermal_category: thermalCategory,
          wind_direction_th: windDirectionTh,
          dominant_taste: tasteBreakdown[0],
          phase_percentages: phasePercentages,
          top_target_grids: topGrids
        },
        taste_breakdown: tasteBreakdown,
        grid_12_heatmap: gridBreakdown,
        alerts: alerts,
        recommendations: recommendations
      };
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = TTMFormulaAnalyzer;
  } else {
    global.TTMFormulaAnalyzer = TTMFormulaAnalyzer;
  }
})(typeof window !== "undefined" ? window : globalThis);
