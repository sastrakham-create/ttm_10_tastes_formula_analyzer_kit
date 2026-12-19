window.TTM_DB = {
  "metadata": {
    "schema_version": "1.0.0",
    "title": "ฐานข้อมูลกลไกการออกฤทธิ์ของรสยา ๑๐ และ ๑๒ กองพิกัดสมุฏฐานสำหรับวิเคราะห์ตำรับยาไทย",
    "title_en": "TTM 10-Taste Pharmacodynamics & 12-Somutthan Grid Database for Formula Analysis",
    "core_principles": {
      "two_dimensional_therapy": [
        "มิติที่ 1: หายจากอาการผิดปกติหรือโรคที่เป็นอยู่ (อิงสรรพคุณ/โอชะ)",
        "มิติที่ 2: กองพิกัดสมุฏฐานคืนกลับสู่ธาตุเจ้าเรือนเดิม 7 มิติ โดยไม่เกิดผลข้างเคียงข้ามธาตุ"
      ],
      "element_cycle": {
        "normal_circular": [
          "ชาติ (ต้นธาตุ - สร้างใหม่)",
          "จลนะ (กลางธาตุ - ไหลเวียน/เปลี่ยนแปลง)",
          "ภินนะ (ปลายธาตุ - เสื่อมสลาย/ขับมูลธาตุ)"
        ],
        "pathological_linear_ratanadhatu_5": [
          "กำเริบ",
          "หย่อน",
          "พิการ",
          "แตก",
          "ออกจากร่างกาย (มรณะ)"
        ]
      },
      "like_to_like_affinity": "โอชะของรสยาภายนอกซึมซาบได้ดีในกัมมโอชะของธาตุภายในที่มีลักษณะมหาภูตรูป 4 เหมือนกัน"
    }
  },
  "somutthan_12_grid": [
    {
      "id": "pitta_chati",
      "name_th": "พัทธปิตตะ (พัทธจิตต์)",
      "element": "techo",
      "tridosha": "pitta",
      "phase": "chati",
      "phase_th": "ต้นธาตุ (ชาติ)",
      "baseline_element": "apo_warm",
      "anatomical_seat": "ไอความร้อนของน้ำดีในถุงน้ำดี (ฝัก) ใต้เนื้อตับ (สัมพันธ์กับดวงจิต)",
      "function": "ชาติธาตุไฟ 4 กอง ให้เกิดลักษณะความร้อน-เย็นที่เหมาะสม",
      "active_time_cycle_3": "22:00-02:00 (กลางคืน)",
      "therapy_if_excess": "รสยาฤทธิ์เย็น + โอชะบำรุงน้ำดี",
      "therapy_if_deficient": "รสยาฤทธิ์ร้อน + โอชะบำรุงน้ำดี"
    },
    {
      "id": "pitta_chalana",
      "name_th": "อพัทธปิตตะ (อพัทธจิตต์)",
      "element": "techo",
      "tridosha": "pitta",
      "phase": "chalana",
      "phase_th": "กลางธาตุ (จลนะ)",
      "baseline_element": "techo_warm",
      "anatomical_seat": "ไอความร้อนของน้ำดีนอกฝัก ไหลสู่ไส้อ่อนและระบบสังสรณโลหิต",
      "function": "จลนะธาตุไฟ 4 กอง ย่อยสลายอาหารใหม่ (ปริณามัคคี) และแผ่ซ่านความร้อนทั่วกาย",
      "active_time_cycle_3": "10:00-14:00 (กลางวัน)",
      "therapy_if_excess": "รสยาฤทธิ์เย็น/สุขุม ลดความร้อนและช่วยแผ่ซ่าน",
      "therapy_if_deficient": "รสยาฤทธิ์ร้อน/เผ็ดร้อน/เค็ม กระตุ้นไฟย่อยอาหาร"
    },
    {
      "id": "pitta_phinna",
      "name_th": "กำเดา",
      "element": "techo",
      "tridosha": "pitta",
      "phase": "phinna",
      "phase_th": "ปลายธาตุ (ภินนะ)",
      "baseline_element": "vayo_warm",
      "anatomical_seat": "ไอความร้อนของธาตุ 41 ประการ (ยกเว้นน้ำดี) โดยเฉพาะไอความร้อนของโลหิต (เตโชโลหิตัง)",
      "function": "ภินนะมูลปิตตะ (ไอความร้อนส่วนเกิน) ออกทางทวารและผิวหนัง รักษาความอ่อนนิ่มและวัฒนะของธาตุ",
      "active_time_cycle_3": "ตลอดเวลา (แปรผันตามพัทธะและอพัทธปิตตะ)",
      "therapy_if_excess": "รสเย็น/หอมเย็น/จืด/ขม ดับพิษร้อนและขับมูลปิตตะ",
      "therapy_if_deficient": "รสหวาน/ขม/เค็ม บำรุงโลหิตและไฟธาตุ"
    },
    {
      "id": "vata_chati",
      "name_th": "หทัยวาตะ",
      "element": "vayo",
      "tridosha": "vata",
      "phase": "chati",
      "phase_th": "ต้นธาตุ (ชาติ)",
      "baseline_element": "apo_warm",
      "anatomical_seat": "ธาตุลมในน้ำเลี้ยงหัวใจ ภายในหทัยวัตถุ ตั้งอยู่บนเนื้อหัวใจ (มังสหทยัง)",
      "function": "ชาติธาตุลม 6 กอง ควบคุมการเคลื่อนไหว (กายวิญญัตติ) สติสัมปชัญญะ และการรับรู้ของประสาท 5",
      "active_time_cycle_3": "02:00-06:00 (กลางคืน)",
      "therapy_if_excess": "รสหอมเย็น/หวานเย็น ลดความร้อนน้ำเลี้ยงหัวใจให้ผ่องใส",
      "therapy_if_deficient": "รสขม/หอมสุขุม/หวาน บำรุงหทัยวาตะให้มีกำลัง"
    },
    {
      "id": "vata_chalana",
      "name_th": "สัตถกวาตะ",
      "element": "vayo",
      "tridosha": "vata",
      "phase": "chalana",
      "phase_th": "กลางธาตุ (จลนะ)",
      "baseline_element": "techo_warm",
      "anatomical_seat": "ธาตุลมที่เคลื่อนกระทบกายประสาทของธาตุดินทั่วร่างกาย (ยกเว้นอุทริยังและกรีสัง)",
      "function": "จลนะธาตุลม 6 กอง พัดพาเลือดลมและโอชะไปตามเส้นเอ็นและช่องท้อง",
      "active_time_cycle_3": "14:00-18:00 (กลางวัน)",
      "therapy_if_excess": "รสฝาด/หอมเย็น ระงับลมที่เคลื่อนแรงเกินไป",
      "therapy_if_deficient": "รสเผ็ดร้อน/สุขุม/ขม กระตุ้นการเคลื่อนหมุนเวียนของลม"
    },
    {
      "id": "vata_phinna",
      "name_th": "สุมนาวาตะ",
      "element": "vayo",
      "tridosha": "vata",
      "phase": "phinna",
      "phase_th": "ปลายธาตุ (ภินนะ)",
      "baseline_element": "vayo_warm",
      "anatomical_seat": "ธาตุลมที่เคลื่อนหมุนเวียนจากหัวใจไปยังทวาร 9+1 และประสาท 5",
      "function": "ภินนะมูลวาตะและนำพาไอความร้อนออกสู่ส่วนปลายและทวารของร่างกาย",
      "active_time_cycle_3": "ปลายทางของหทัยวาตะและสัตถกวาตะ",
      "therapy_if_excess": "รสฝาด/หอมเย็น ควบคุมลมปลายทาง",
      "therapy_if_deficient": "รสหอมเย็น/ขม/เผ็ดร้อน/จืด ช่วยให้ลมระบายออกสู่ทวาร"
    },
    {
      "id": "semha_chati",
      "name_th": "ศอเสมหะ",
      "element": "apo",
      "tridosha": "semha",
      "phase": "chati",
      "phase_th": "ต้นธาตุ (ชาติ)",
      "baseline_element": "apo_warm",
      "anatomical_seat": "ธาตุน้ำบริเวณลำคอ (ศอ) ช่องปาก จุดรวมเส้นเอ็นน้อยใหญ่",
      "function": "ชาติธาตุน้ำ 12 กอง ให้ลำคอชุ่มชื้น ช่วยการรับรสและกลืนอาหารใหม่",
      "active_time_cycle_3": "18:00-22:00 (กลางคืน)",
      "therapy_if_excess": "รสเปรี้ยว/เผ็ดร้อน/ขม กัดและกระจายเสมหะ",
      "therapy_if_deficient": "รสหวาน/จืด/เปรี้ยวอ่อน บำรุงความชุ่มชื้นลำคอ"
    },
    {
      "id": "semha_chalana",
      "name_th": "อุระเสมหะ",
      "element": "apo",
      "tridosha": "semha",
      "phase": "chalana",
      "phase_th": "กลางธาตุ (จลนะ)",
      "baseline_element": "techo_warm",
      "anatomical_seat": "ธาตุน้ำช่วงกึ่งกลางลำคอถึงระดับสะดือ (ทรวงอก กระเพาะอาหาร ไส้อ่อน)",
      "function": "จลนะธาตุน้ำ 12 กอง ไหลเวียนสู่ระยางค์ ช่วยดูดซึมรสโอชะและป้องกันไฟย่อยอาหารกัดไส้",
      "active_time_cycle_3": "06:00-10:00 (กลางวัน)",
      "therapy_if_excess": "รสเปรี้ยว/เค็ม/เผ็ดร้อน/ขม ฟอกและขับเสมหะให้ไหลเวียน",
      "therapy_if_deficient": "รสหวาน/จืด บำรุงธาตุน้ำให้บริบูรณ์"
    },
    {
      "id": "semha_phinna",
      "name_th": "คูถเสมหะ",
      "element": "apo",
      "tridosha": "semha",
      "phase": "phinna",
      "phase_th": "ปลายธาตุ (ภินนะ)",
      "baseline_element": "vayo_warm",
      "anatomical_seat": "ธาตุน้ำช่วงแนวสะดือถึงทวารด้านล่าง (อโธคทวาร: ทวารหนัก ทวารเบา)",
      "function": "ภินนะมูลเสมหะ (ปัสสาวะ เมือกมัน ของเสียธาตุน้ำ) ออกทางทวารเบื้องล่าง",
      "active_time_cycle_3": "ปลายทางของระบบเสมหะ",
      "therapy_if_excess": "รสฝาด คุม/ผูก/ปิดธาตุ",
      "therapy_if_deficient": "รสจืด/เปรี้ยว/เค็ม ขับปัสสาวะและมูลเสมหะออก"
    },
    {
      "id": "pathawi_chati",
      "name_th": "หทัย",
      "element": "pathawi",
      "tridosha": "pathawi",
      "phase": "chati",
      "phase_th": "ต้นธาตุ (ชาติ)",
      "baseline_element": "apo_warm",
      "anatomical_seat": "เนื้อหัวใจ (มังสหทยัง) ที่ชุ่มด้วยโลหิต และหทัยวัตถุ",
      "function": "ชาติธาตุดิน 20 ประการ เป็นที่ตั้งของดวงจิตและฐานการสร้างธาตุ",
      "active_time_cycle_3": "ตลอดเวลา (ฟื้นฟูเด่นกลางคืน)",
      "therapy_if_excess": "รสหอมเย็น/ขมเย็น ระงับความร้อนที่กระทบหทัยรูป",
      "therapy_if_deficient": "รสหวาน/หอมเย็น บำรุงเนื้อหัวใจและน้ำเลี้ยงหัวใจ"
    },
    {
      "id": "pathawi_chalana",
      "name_th": "อุทริยะ",
      "element": "pathawi",
      "tridosha": "pathawi",
      "phase": "chalana",
      "phase_th": "กลางธาตุ (จลนะ)",
      "baseline_element": "techo_warm",
      "anatomical_seat": "โอชะจากอาหาร 4 ประเภท ภายในไส้ใหญ่และระบบไหลเวียน",
      "function": "จลนะธาตุดิน 20 ประการ หล่อเลี้ยงกลุ่มรูปของธาตุดินให้ดำรงอยู่และซ่อมแซมส่วนสึกหรอ",
      "active_time_cycle_3": "ตลอดเวลา (เด่นช่วงย่อยอาหารกลางวัน)",
      "therapy_if_excess": "รสเปรี้ยว/เค็ม/ขม ช่วยย่อยและระบายอามะธาตุ",
      "therapy_if_deficient": "รสหวาน/มัน/เผ็ดร้อน บำรุงโอชะและไฟย่อยอาหาร"
    },
    {
      "id": "pathawi_phinna",
      "name_th": "กรีสะ",
      "element": "pathawi",
      "tridosha": "pathawi",
      "phase": "phinna",
      "phase_th": "ปลายธาตุ (ภินนะ)",
      "baseline_element": "vayo_warm",
      "anatomical_seat": "มูลธาตุดินของเสีย (อุจจาระ ขี้ไคล รังแค ของเสียจากอวัยวะ) ขับออกทางทวาร 9+1",
      "function": "ภินนะมูลธาตุดินออกจากร่างกาย เพื่อให้เกิดกระบวนการชาติในวงรอบใหม่",
      "active_time_cycle_3": "ปลายทางของระบบธาตุดิน",
      "therapy_if_excess": "รสฝาด ห้ามระบาย ปิดธาตุ",
      "therapy_if_deficient": "รสเปรี้ยว/เค็ม/เมาเบื่อ/จืด ระบายอุจจาระและมูลธาตุ"
    }
  ],
  "tastes_10_matrix": [
    {
      "id": "bland",
      "name_th": "รสจืด",
      "name_en": "Bland",
      "thermal_property": "cool",
      "thermal_property_th": "เย็น",
      "thermal_score": -2,
      "wind_direction": "downward",
      "base_elements": [
        "apo",
        "techo_cool"
      ],
      "material_texture": "fine_fluid",
      "target_affinities": [
        "ศอเสมหะ",
        "อุระเสมหะ",
        "คูถเสมหะ",
        "ทวารเบา (มูตร)"
      ],
      "somutthan_effects": {
        "chati": "increase_semha",
        "chalana": "decrease_pitta",
        "phinna": "increase_semha_vata_downward",
        "primary_target_grids": [
          "semha_chati",
          "semha_chalana",
          "semha_phinna",
          "pitta_chalana",
          "vata_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "decrease",
        "vata": "downward_cool",
        "semha": "increase_and_drain"
      },
      "indications": [
        "แก้ทางเสมหะ",
        "ขับปัสสาวะ",
        "แก้ไข้กำเดา ไข้พิษ ไข้สันนิบาต",
        "แก้ร้อนในกระหายน้ำ",
        "ดับพิษกาฬ",
        "แก้กองประเมหะ 20"
      ],
      "contraindications_red_flags": [
        "น้ำนมเลวในทารกปฐมวัย (ไม่ช่วยสร้างดิน-น้ำ)",
        "ภาวะไฟย่อยอาหารหย่อนรุนแรง"
      ],
      "overuse_risks": "ธาตุไฟอ่อนกำลัง ขับมูลเสมหะ/ปัสสาวะมากเกินปกติ",
      "sample_herbs": [
        {
          "name": "รากหญ้าคา",
          "tastes": [
            "จืด"
          ],
          "mechanism": "ขับปัสสาวะ ลดความร้อนอุระเสมหะ-อพัทธปิตตะ"
        },
        {
          "name": "หญ้าปากควาย",
          "tastes": [
            "จืด"
          ],
          "mechanism": "ลดจลนะอพัทธปิตตะ ดับพิษกาฬ"
        },
        {
          "name": "ทนดี",
          "tastes": [
            "จืด"
          ],
          "mechanism": "ส่งเสริมภินนะสุมนาวาตะและคูถเสมหะ แก้ประเมหะ 20"
        },
        {
          "name": "ว่านกลีบแรด",
          "tastes": [
            "จืด"
          ],
          "mechanism": "ลดจลนะอพัทธปิตตะ แก้ไข้ ขับปัสสาวะ"
        }
      ]
    },
    {
      "id": "aromatic_cool",
      "name_th": "รสหอมเย็น",
      "name_en": "Aromatic-Cool",
      "thermal_property": "cool",
      "thermal_property_th": "เย็น",
      "thermal_score": -2,
      "wind_direction": "downward",
      "base_elements": [
        "vayo",
        "techo_cool"
      ],
      "material_texture": "very_fine_volatile",
      "target_affinities": [
        "หทัยรูป (มังสหทยัง + หทัยวัตถุ)",
        "น้ำเลี้ยงหัวใจ",
        "ฆานประสาท",
        "เส้นเอ็น (สุขุมวาตะ)"
      ],
      "somutthan_effects": {
        "chati": "increase_vata_pathawi",
        "chalana": "decrease_pitta",
        "phinna": "increase_sukhuma_vata",
        "primary_target_grids": [
          "vata_chati",
          "vata_phinna",
          "pitta_chati",
          "pathawi_chati"
        ]
      },
      "tridosha_impact": {
        "pitta": "decrease_core_heat",
        "vata": "calm_and_flow_micro",
        "semha": "mild_increase"
      },
      "indications": [
        "ทำให้ชื่นใจ บำรุงหัวใจและดวงจิต",
        "บำรุงครรภ์รักษา",
        "แก้อ่อนเพลีย ชูกำลัง",
        "แก้กระหายน้ำ ดับพิษร้อน",
        "แก้ลมกองละเอียดกำเริบ"
      ],
      "contraindications_red_flags": [
        "โรคลมจุกเสียดแน่น (วิสมธาตุ)",
        "โรคลมป่วง (มันทธาตุ)"
      ],
      "overuse_risks": "ไอความร้อนบริเวณท้องลดลง ทำให้ลมกองหยาบ (โอฬาริกวาตะ) คั่งค้างในลำไส้",
      "sample_herbs": [
        {
          "name": "น้ำดอกไม้เทศ",
          "tastes": [
            "หอมเย็น"
          ],
          "mechanism": "ส่งเสริมชาติหทัยวาตะและภินนะสุมนาวาตะ"
        },
        {
          "name": "ดอกสารภี",
          "tastes": [
            "หอมเย็น"
          ],
          "mechanism": "บำรุงหทัยวาตะและพัทธปิตตะ ล้อมตับดับพิษ"
        },
        {
          "name": "เกสรบัวหลวง",
          "tastes": [
            "หอมเย็น",
            "ฝาด"
          ],
          "mechanism": "บำรุงหทัยวาตะ พัทธปิตตะ ตับ ปอด หัวใจ"
        },
        {
          "name": "ดอกพิกุล",
          "tastes": [
            "หอมเย็น"
          ],
          "mechanism": "บำรุงดวงจิต ลดความร้อนพัทธปิตตะและกำเดา"
        },
        {
          "name": "พิมเสนเกล็ด",
          "tastes": [
            "หอมเย็น"
          ],
          "mechanism": "บำรุงหัวใจ กระจายลมสุมนาวาตะ"
        }
      ]
    },
    {
      "id": "astringent",
      "name_th": "รสฝาด",
      "name_en": "Astringent",
      "thermal_property": "cool",
      "thermal_property_th": "เย็น",
      "thermal_score": -1,
      "wind_direction": "downward",
      "base_elements": [
        "pathawi",
        "vayo_tense"
      ],
      "material_texture": "coarse_dry",
      "target_affinities": [
        "เนื้อ (มังสัง)",
        "เส้นเอ็น (นหารู)",
        "ผิวหนัง (ตโจ)",
        "ไส้ใหญ่ (อันตัง)"
      ],
      "somutthan_effects": {
        "chati": "stabilize_pitta_chati",
        "chalana": "decrease_pitta_vata",
        "phinna": "decrease_vata_seal",
        "primary_target_grids": [
          "vata_chalana",
          "vata_phinna",
          "pitta_chalana",
          "pathawi_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "suppress",
        "vata": "tense_constrict",
        "semha": "dry_bind"
      },
      "indications": [
        "สมานแผลทั้งภายนอกและภายใน",
        "คุมธาตุ ผูกธาตุ ปิดธาตุ",
        "แก้บิด แก้ท้องร่วง",
        "ชะล้างแผล กัดเนื้อร้าย (ฝาดจัด)",
        "แก้ฟกบวม",
        "แก้กระหายน้ำจากพัทธปิตตะกำเริบ"
      ],
      "contraindications_red_flags": [
        "โรคไอ",
        "ท้องผูก",
        "โรคลม",
        "โรคพรรดึก",
        "เตโชธาตุพิการ"
      ],
      "overuse_risks": "ช่องว่าง (อากาศธาตุ) แคบเกินไป ลมเคร่งตึงอยู่กับที่ ไฟแผ่กระจายไม่ได้เกิดความร้อนระอุในธาตุดิน และธาตุน้ำข้นงวด",
      "sample_herbs": [
        {
          "name": "เปลือกแค",
          "tastes": [
            "ฝาด",
            "เค็ม"
          ],
          "mechanism": "ลดจลนะ-ภินนะวาตะ ปิดธาตุ"
        },
        {
          "name": "เปลือกโมกมัน",
          "tastes": [
            "ฝาด",
            "ขม"
          ],
          "mechanism": "ลดการบีบตัวไส้ใหญ่ แก้ลงท้อง แก้กำเดา"
        },
        {
          "name": "สีเสียดเทศ/ไทย",
          "tastes": [
            "ฝาด"
          ],
          "mechanism": "ทำให้โกฎฐาสยาวาตาเคร่งตึง ปิดธาตุ"
        },
        {
          "name": "โกฐน้ำเต้า",
          "tastes": [
            "ฝาด",
            "มัน"
          ],
          "mechanism": "ลดลมร้อน ขับลมลงคูถทวาร (ถ่ายเองปิดเอง)"
        }
      ]
    },
    {
      "id": "sweet",
      "name_th": "รสหวาน",
      "name_en": "Sweet",
      "thermal_property": "cool",
      "thermal_property_th": "เย็น",
      "thermal_score": -1,
      "wind_direction": "downward",
      "base_elements": [
        "pathawi",
        "apo"
      ],
      "material_texture": "coarse_moist",
      "target_affinities": [
        "ไส้ใหญ่ (อันตัง)",
        "เนื้อ (มังสัง)",
        "เนื้อตา (มังสจักษุ)",
        "เนื้อลิ้น (มังสชิวหา)",
        "เนื้อหัวใจ (มังสหทยัง)"
      ],
      "somutthan_effects": {
        "chati": "increase_all_4_elements",
        "chalana": "stimulate_parinamaggi_then_cool_if_excess",
        "phinna": "decrease_if_excess",
        "primary_target_grids": [
          "pathawi_chati",
          "pathawi_chalana",
          "pitta_chati",
          "semha_chati",
          "vata_chati"
        ]
      },
      "tridosha_impact": {
        "pitta": "mild_nourish_then_cool",
        "vata": "nourish_and_calm",
        "semha": "increase"
      },
      "indications": [
        "ซึมซาบเนื้อ ทำให้เนื้อชุ่มชื้น (เรียกเนื้อ)",
        "บำรุงกำลัง แก้อ่อนเพลีย",
        "แก้ไอ เสมหะแห้ง แก้หอบ",
        "แก้ซูบผอม ซีดเซียว",
        "บำรุงตา",
        "แก้ใจชื่นขึ้น (คู่กับรสหอม)"
      ],
      "contraindications_red_flags": [
        "ฟันผุ",
        "เสมหะเฟื่อง (เสมหะกำเริบ)",
        "อาเจียน",
        "โรคเบาหวาน (อามะธาตุเกิน)",
        "น้ำเหลืองเสีย",
        "บาดแผลแฉะ"
      ],
      "overuse_risks": "ใช้เป็นนิจทำให้กลางธาตุ (ไฟ) และปลายธาตุ (ลม) เสียเจ้าเรือน น้ำย่อยเย็นลง ย่อยได้น้อยลง เกิดอามะและมูลธาตุสะสม",
      "sample_herbs": [
        {
          "name": "ชะเอมเทศ (ราก)",
          "tastes": [
            "หวาน",
            "ขม"
          ],
          "mechanism": "ส่งเสริมชาติพัทธปิตตะและหทัยวาตะ แก้กำเดา คอแห้ง"
        },
        {
          "name": "หัวหอม",
          "tastes": [
            "หวาน"
          ],
          "mechanism": "กระตุ้นปริณามัคคี เจริญไฟธาตุ แก้ลมพรรดึก"
        },
        {
          "name": "น้ำผึ้ง",
          "tastes": [
            "หวาน",
            "ฝาด",
            "ร้อน"
          ],
          "mechanism": "น้ำรสหวานที่มีโอชะดีที่สุด สมานแผล บำรุงธาตุ"
        },
        {
          "name": "น้ำอ้อย/ขัณฑสกร",
          "tastes": [
            "หวาน",
            "เย็น"
          ],
          "mechanism": "ส่งเสริมศอเสมหะ ขับปัสสาวะ แก้อาเจียนและหืดไอ"
        }
      ]
    },
    {
      "id": "bitter",
      "name_th": "รสขม",
      "name_en": "Bitter",
      "thermal_property": "sukhuma",
      "thermal_property_th": "สุขุม (อุ่นพอดี)",
      "thermal_score": 0,
      "wind_direction": "balanced",
      "base_elements": [
        "vayo",
        "techo_warm"
      ],
      "material_texture": "fine",
      "target_affinities": [
        "น้ำดีในฝัก/นอกฝัก (ปิตตะ)",
        "โลหิต",
        "เนื้อ (มังสัง)",
        "ผิวหนัง (ตโจ)",
        "หทัยวาตะ-สัตถกวาตะ-สุมนาวาตะ"
      ],
      "somutthan_effects": {
        "chati": "balance_pitta_vata",
        "chalana": "balance_and_disperse_pitta_vata",
        "phinna": "increase_pitta_vata_clearance",
        "primary_target_grids": [
          "pitta_chati",
          "pitta_chalana",
          "pitta_phinna",
          "vata_chati",
          "vata_chalana",
          "vata_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "normalize_and_disperse",
        "vata": "increase_micro_flow",
        "semha": "decrease"
      },
      "indications": [
        "บำรุงโลหิตและดี",
        "แก้ไข้เพื่อดี แก้ดีฟุ้ง ดีเดือด ดีพลุ่ง ดีซ่าน",
        "โลหิตพิการ",
        "เจริญอาหาร",
        "แก้ร้อนในกระหายน้ำ",
        "ชำระปากให้รู้รสอาหาร"
      ],
      "contraindications_red_flags": [
        "โรคหัวใจพิการ",
        "โรคลมจุกเสียด แน่นเฟ้อ (ลมกองหยาบ)",
        "ปฐมวัย (แรกเกิด-16 ปี: กดเสมหะ)",
        "ปัจฉิมวัย (32 ปีขึ้นไป: ลมกำเริบ)"
      ],
      "overuse_risks": "ลมกองละเอียดกำเริบ ลมกองหยาบหย่อนเกิดมูลวาตะคั่งในท้อง ร่างกายพึ่งพารสขมภายนอก (หากขมเย็น เช่น ฟ้าทะลายโจร จะกดจลนะ-ภินนะของไฟและลม)",
      "sample_herbs": [
        {
          "name": "จันทน์แดง",
          "tastes": [
            "ขม",
            "เย็น"
          ],
          "mechanism": "ปรับพัทธปิตตะ หทัยวาตะ ดับพิษไข้"
        },
        {
          "name": "เถาบอระเพ็ด",
          "tastes": [
            "ขม"
          ],
          "mechanism": "บำรุงธาตุไฟ กระจายและขับมูลธาตุ แก้ไข้พิษ ไข้กาฬ"
        },
        {
          "name": "รากปลาไหลเผือก",
          "tastes": [
            "ขม",
            "เมาเบื่อ"
          ],
          "mechanism": "จลนะและภินนะมูลธาตุ ถ่ายพิษ ตัดไข้"
        },
        {
          "name": "รากชิงชี่",
          "tastes": [
            "ขม"
          ],
          "mechanism": "ขับลมสัตถกวาตะ ปรับกำเดา แก้ไข้เพื่อดีและโลหิต"
        }
      ]
    },
    {
      "id": "sour",
      "name_th": "รสเปรี้ยว",
      "name_en": "Sour",
      "thermal_property": "hot",
      "thermal_property_th": "ร้อน",
      "thermal_score": 1,
      "wind_direction": "upward",
      "base_elements": [
        "pathawi",
        "techo_hot"
      ],
      "material_texture": "fine_penetrating",
      "target_affinities": [
        "ไส้น้อย (อันตคุณัง)",
        "เส้นเอ็น (นหารู)",
        "เนื้อลิ้น (มังสชิวหา)",
        "ระบบเสมหะทั้ง 3",
        "โลหิต"
      ],
      "somutthan_effects": {
        "chati": "increase_semha_via_saliva",
        "chalana": "increase_vata_pitta_semha_sequentially",
        "phinna": "increase_bowel_and_semha_drainage",
        "primary_target_grids": [
          "semha_chati",
          "semha_chalana",
          "semha_phinna",
          "vata_chalana",
          "pathawi_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "increase",
        "vata": "stimulate_peristalsis",
        "semha": "increase_volume_and_liquefy"
      },
      "indications": [
        "แก้เสมหะ กัดเสมหะ (ศอ-อุระ-คูถเสมหะ)",
        "ฟอกโลหิต ขับโลหิตระดู",
        "ระบายอุจจาระธาตุ ผายธาตุ",
        "แก้กระหายน้ำ",
        "เจริญรสอาหาร เกิดเขฬะ",
        "ฟอกหัวฝี เร่งฝีให้สุก"
      ],
      "contraindications_red_flags": [
        "โรคน้ำเหลืองเสีย",
        "ท้องเสีย (มันทปริณามัคคี)",
        "ไข้เพื่อปิตตะ ไข้พิษ ไข้กาฬ",
        "โรคโลหิตจาง",
        "มัชฌิมวัย (16-32 ปี ควรลดสัดส่วน)"
      ],
      "overuse_risks": "ขับน้ำออกจากธาตุดินมากเกินไปจนธาตุดินแห้งร้อน (เตโชปถวีเพิ่ม) และลดเตโชโลหิตัง",
      "sample_herbs": [
        {
          "name": "น้ำมะนาว",
          "tastes": [
            "เปรี้ยว"
          ],
          "mechanism": "เพิ่มจลนะธาตุ 4 กัดเสมหะ ฟอกโลหิต แก้รัตตปิตตะ"
        },
        {
          "name": "ลูกมะขามป้อมอ่อน",
          "tastes": [
            "เปรี้ยว",
            "หวาน"
          ],
          "mechanism": "แก้พรรดึก แก้พยาธิกองเสมหะ บำรุงเนื้อ"
        },
        {
          "name": "เนื้อในมะขาม",
          "tastes": [
            "เปรี้ยวจัด"
          ],
          "mechanism": "ฟอกโลหิตสตรีหลังคลอด ระบายคูถเสมหะ"
        },
        {
          "name": "รากส้มกุ้งทั้ง 2",
          "tastes": [
            "เปรี้ยว"
          ],
          "mechanism": "ซึมซาบเส้นเอ็น ถ่ายเส้นเอ็น แก้ช้ำใน กัดเสมหะ"
        }
      ]
    },
    {
      "id": "oily",
      "name_th": "รสมัน",
      "name_en": "Oily / Nutty",
      "thermal_property": "hot",
      "thermal_property_th": "ร้อน",
      "thermal_score": 1,
      "wind_direction": "upward",
      "base_elements": [
        "apo",
        "pathawi"
      ],
      "material_texture": "coarse_heavy",
      "target_affinities": [
        "เส้นเอ็น (นหารู)",
        "ข้อต่อและน้ำไขข้อ (ลสิกา)",
        "เยื่อในกระดูก (อัฐิมิญชัง)",
        "มันข้น (เมโท)"
      ],
      "somutthan_effects": {
        "chati": "nourish_inner_pathawi_apo",
        "chalana": "increase_pitta_digestive_and_inner_vata",
        "phinna": "decrease_pitta_skin_dissipation",
        "primary_target_grids": [
          "pitta_chalana",
          "vata_chalana",
          "pathawi_chalana"
        ]
      },
      "tridosha_impact": {
        "pitta": "increase_latent_heat",
        "vata": "lubricate_joints_tendons",
        "semha": "thicken_cohesive"
      },
      "indications": [
        "แก้เส้นเอ็นพิการ บำรุงเส้นเอ็น",
        "บำรุงน้ำไขข้อ แก้ขัดข้อ",
        "บำรุงเยื่อในกระดูก",
        "บำรุงร่างกาย เป็นยาอายุวัฒนะ",
        "ให้ความอบอุ่นแก่ร่างกาย"
      ],
      "contraindications_red_flags": [
        "เสมหะพิการ (ไอ หอบ บิด)",
        "ไข้ต่างๆ ไข้พิษ ไข้เหนือ",
        "ร้อนใน กระหายน้ำ"
      ],
      "overuse_risks": "เกิดความร้อนแฝงสุมอยู่ภายใน ขับเหงื่อ (มูลปิตตะ) ออกทางผิวหนังได้ยาก และลดช่องว่าง (อากาศธาตุ) เช่น เส้นเลือดตีบ",
      "sample_herbs": [
        {
          "name": "งาดำ",
          "tastes": [
            "มัน",
            "ฝาด",
            "หวาน"
          ],
          "mechanism": "เพิ่มจลนะอพัทธปิตตะ ให้ความอบอุ่นชั้นใน รสฝาดหวานช่วยคุมไฟ"
        },
        {
          "name": "แก่นกันเกรา",
          "tastes": [
            "มัน",
            "เฝื่อน",
            "ฝาด"
          ],
          "mechanism": "บำรุงไขมันและธาตุชั้นใน รสฝาดคุมไฟและลม"
        },
        {
          "name": "แก่นสน",
          "tastes": [
            "มัน",
            "ขม",
            "หอม",
            "เผ็ด"
          ],
          "mechanism": "บำรุงน้ำมันในกระดูก รสรองช่วยกระจายความร้อนออกปลาย"
        },
        {
          "name": "เมล็ดถั่วเขียว",
          "tastes": [
            "มัน"
          ],
          "mechanism": "บำรุงเนื้อและกระดูก แก้ขัดข้อ"
        }
      ]
    },
    {
      "id": "salty",
      "name_th": "รสเค็ม",
      "name_en": "Salty",
      "thermal_property": "hot",
      "thermal_property_th": "ร้อน",
      "thermal_score": 2,
      "wind_direction": "upward",
      "base_elements": [
        "apo",
        "techo_hot"
      ],
      "material_texture": "fine_penetrating_all",
      "target_affinities": [
        "ผิวหนัง (ตโจ)",
        "เส้นขน (โลมา)",
        "เส้นเอ็น (นหารู)",
        "กระดูก (อัฐิ)",
        "ทั่วสรรพางค์กาย"
      ],
      "somutthan_effects": {
        "chati": "heat_semha_chati",
        "chalana": "increase_all_4_middle_grids",
        "phinna": "increase_outward_to_skin_and_urine",
        "primary_target_grids": [
          "pitta_chalana",
          "vata_chalana",
          "semha_chalana",
          "pathawi_chalana",
          "semha_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "increase",
        "vata": "increase_flow",
        "semha": "heat_and_liquefy_mucus"
      },
      "indications": [
        "ซึมซาบผิวหนัง แก้โรคผิวหนัง ผื่นคัน ผิวชา",
        "รักษาไม่ให้เนื้อเน่า (ชีวิตรูป)",
        "ขับเมือกมันในลำไส้ (ประเมหะ)",
        "ฟอกโลหิต แก้เสมหะเหนียว",
        "ขับปัสสาวะ ล้างนิ่ว",
        "ช่วยนำพารสยาอื่นซึมซาบทั่วกาย"
      ],
      "contraindications_red_flags": [
        "อุจจาระธาตุพิการ",
        "โรคบิดมูกเลือด",
        "กระเพาะอาหารเป็นแผล",
        "มัชฌิมวัยและปัจฉิมวัย (ควรลดสัดส่วน)"
      ],
      "overuse_risks": "น้ำลายและเสมหังข้นงวดแห้ง เลือดร้อนไหลเวียนแรงเกินไป ธาตุดินเสื่อมสลายเร็วขึ้น",
      "sample_herbs": [
        {
          "name": "เหงือกปลาหมอ",
          "tastes": [
            "เค็ม"
          ],
          "mechanism": "เพิ่มจลนะอพัทธปิตตะและอุระเสมหะ รักษาผิวหนังและกายประสาท"
        },
        {
          "name": "เกลือสินเธาว์",
          "tastes": [
            "เค็ม"
          ],
          "mechanism": "เพิ่มเตโชอาโป แก้พรรดึก จุกเสียด ไข้กำเดา"
        },
        {
          "name": "น้ำด่างต่างๆ",
          "tastes": [
            "เค็ม",
            "กร่อย"
          ],
          "mechanism": "ช่วยไตกรองมูตร สลายประเมหะ ล้างปัสสาวะ"
        },
        {
          "name": "แสมทะเล",
          "tastes": [
            "เค็ม",
            "เฝื่อน",
            "ขม"
          ],
          "mechanism": "แก้ลมในกระดูก แก้กษัย ขับโลหิต"
        }
      ]
    },
    {
      "id": "pungent_hot",
      "name_th": "รสเผ็ดร้อน",
      "name_en": "Pungent-Hot",
      "thermal_property": "hot",
      "thermal_property_th": "ร้อน",
      "thermal_score": 2,
      "wind_direction": "upward",
      "base_elements": [
        "vayo",
        "techo_hot"
      ],
      "material_texture": "fine_expanding",
      "target_affinities": [
        "ไส้ใหญ่ (โอฬาริกวาตะ)",
        "เส้นเอ็น (สุขุมวาตะ - กรณีมีกลิ่นหอม)",
        "กระดูก (อัฐิ)",
        "ผิวหนังทุกเส้นขน"
      ],
      "somutthan_effects": {
        "chati": "decrease_apo_pathawi_chati",
        "chalana": "increase_vata_pitta_strongly",
        "phinna": "increase_vata_and_sweat",
        "primary_target_grids": [
          "vata_chalana",
          "vata_phinna",
          "pitta_chalana",
          "pitta_phinna"
        ]
      },
      "tridosha_impact": {
        "pitta": "increase",
        "vata": "activate_cold_stagnant_wind",
        "semha": "decrease_dry"
      },
      "indications": [
        "แก้ลมจุกเสียด แน่นเฟ้อ ขับผายลม (ลมกองหยาบ)",
        "บำรุงเตโชธาตุ ช่วยย่อยอาหาร",
        "บำรุงธาตุ แก้ธาตุพิการ",
        "ขับระดู ขับเหงื่อ",
        "ขยายอากาศธาตุ (เช่น ขิง)",
        "แก้ลมกองละเอียด (กรณีรสเผ็ดร้อนอย่างละเอียด/หอม)"
      ],
      "contraindications_red_flags": [
        "ไข้ตัวร้อน ไข้พิษ ไข้เหนือ เพ้อคลั่ง",
        "พิษโลหิต โลหิตแตกซ่าน",
        "โทสันฑฆาต (ทำให้สันนิจจิตโลหิตแห้งติดสันหลัง)",
        "หญิงตั้งครรภ์ (กระทบมูลปฏิสนธิและทารก)",
        "ลมที่ร้อนจัดจนเคร่งตึงอยู่กับที่"
      ],
      "overuse_risks": "ธาตุน้ำงวดแห้ง ไฟบริเวณท้องกำเริบดันลมกองละเอียดไปคั่งค้างด้านบนของร่างกาย",
      "sample_herbs": [
        {
          "name": "พริกไทย",
          "tastes": [
            "เผ็ดร้อน"
          ],
          "mechanism": "เพิ่มจลนะ-ภินนะสัตถกวาตะและสุมนาวาตะ แก้ลมในอก เจริญไฟธาตุ"
        },
        {
          "name": "ขิงสด",
          "tastes": [
            "เผ็ดร้อน"
          ],
          "mechanism": "ยาประจำอากาศธาตุ กระจายลมในกองไฟธาตุ แก้พรรดึก จุกเสียด"
        },
        {
          "name": "มหาหิงคุ์",
          "tastes": [
            "เผ็ดร้อน",
            "เหม็นเบื่อ"
          ],
          "mechanism": "ขับลมกองหยาบ แก้อชิณโรค 4 ประการ พรรดึก"
        },
        {
          "name": "เทียนเยาวภาณี",
          "tastes": [
            "หอม",
            "ร้อน"
          ],
          "mechanism": "ขับทั้งลมกองหยาบในท้องและกระจายเสมหะ"
        }
      ]
    },
    {
      "id": "intoxicating_toxic",
      "name_th": "รสเมาเบื่อ",
      "name_en": "Intoxicating / Toxic",
      "thermal_property": "hot",
      "thermal_property_th": "ร้อน (ไฟกรด)",
      "thermal_score": 3,
      "wind_direction": "upward",
      "base_elements": [
        "techo_intense_acidic"
      ],
      "material_texture": "very_fine_deep_penetrating",
      "target_affinities": [
        "กระดูก (อัฐิ)",
        "เยื่อในกระดูก (อัฐิมิญชัง)",
        "กองพิกัดสมุฏฐานต้นธาตุ (ตับ น้ำดี หัวใจ ลำคอ)",
        "ผิวหนัง (ขับพิษ)"
      ],
      "somutthan_effects": {
        "chati": "overstimulate_core_grids",
        "chalana": "rapidly_increase_all_4",
        "phinna": "rapidly_expel_toxins",
        "primary_target_grids": [
          "pitta_phinna",
          "vata_phinna",
          "semha_phinna",
          "pathawi_phinna",
          "pitta_chati",
          "vata_chati"
        ]
      },
      "tridosha_impact": {
        "pitta": "spike_to_match_toxin",
        "vata": "rapid_expulsion",
        "semha": "dry_and_purge"
      },
      "indications": [
        "แก้สรรพพิษ (พิษดี พิษโลหิต พิษเสมหะ พิษวาตะ พิษไข้)",
        "แก้พิษแมลงสัตว์กัดต่อย",
        "แก้โรคทางอาโปธาตุ (ย่อยอามะธาตุ)",
        "ฆ่าพยาธิ แก้โรคผิวหนังเรื้อรัง ผื่นคัน ประดง",
        "ขับพิษในกระดูก"
      ],
      "contraindications_red_flags": [
        "โรคหัวใจพิการ (ทั้งมังสหทยังและหทัยวัตถุ/จิตเวช/หัวใจเต้นผิดจังหวะ)",
        "อาการไอ (อุทธังคมาวาตากำเริบ)",
        "โรคตับ น้ำดี และต่อมน้ำลำคอที่กำเริบร้อน",
        "ผู้ป่วยกำลังน้อย (ต้องสะตุ/ประสะก่อนใช้)"
      ],
      "overuse_risks": "ไอความร้อนมากเกินไปกลายเป็นพิษคั่งค้าง กระทบสติสัมปชัญญะ (คลุ้มคลั่ง เวียนหัว ลิ้นกระด้างคางแข็ง) และโรคตา",
      "sample_herbs": [
        {
          "name": "กัญชา",
          "tastes": [
            "เมาเบื่อ",
            "ขม"
          ],
          "mechanism": "รสรองขมทำให้เด่นทางวาตะ ขับลมจากหทัยวาตะสู่ประสาท 5"
        },
        {
          "name": "สุรา",
          "tastes": [
            "เมาเบื่อ",
            "ขม",
            "หวาน"
          ],
          "mechanism": "รสรองหวานทำให้เด่นทางปิตตะ-โลหิต เพิ่มกำลังพัทธปิตตะ"
        },
        {
          "name": "ขันทองพยาบาท",
          "tastes": [
            "เฝื่อน",
            "เมา"
          ],
          "mechanism": "ขับพิษวาตะ-โลหิตตามผิวหนังและกระดูก"
        },
        {
          "name": "ยาดำ",
          "tastes": [
            "เบื่อ",
            "เหม็น",
            "ขม"
          ],
          "mechanism": "ขับน้ำดี ถ่ายพรรดึก ถ่ายลมลงเบื้องต่ำ"
        },
        {
          "name": "ยางรงทอง",
          "tastes": [
            "เบื่อ",
            "เอียน"
          ],
          "mechanism": "เร่งภินนะมูลธาตุทั้ง 4 อย่างแรง"
        }
      ]
    }
  ],
  "baseline_7_dimensions": {
    "president_tastes_3": {
      "hot": {
        "target_element": "vayo",
        "season": "วสันตฤดู (ฝน)",
        "contraindication": "ไข้พิษร้อน"
      },
      "cool": {
        "target_element": "techo",
        "season": "คิมหันตฤดู (ร้อน)",
        "contraindication": "โรคลม"
      },
      "sukhuma": {
        "target_element": "apo",
        "season": "เหมันตฤดู (หนาว)",
        "contraindication": "ไข้พิษร้อนจัด"
      }
    },
    "dhatu_4_impairment_tastes": {
      "pathawi": [
        "ฝาด",
        "หวาน",
        "มัน",
        "เค็ม"
      ],
      "apo": [
        "เปรี้ยว",
        "ขม",
        "เมาเบื่อ"
      ],
      "vayo": [
        "หอมเย็น (สุขุม)",
        "เผ็ดร้อน"
      ],
      "techo": [
        "จืด",
        "เย็น"
      ]
    },
    "seasons_3": [
      {
        "id": "summer",
        "name_th": "คิมหันตฤดู (ฤดูร้อน)",
        "solar_path": "อชวิถี",
        "dominant_dosha": "pitta",
        "recommended_tastes": [
          "เย็น"
        ]
      },
      {
        "id": "rainy",
        "name_th": "วสันตฤดู (ฤดูฝน)",
        "solar_path": "นาควิถี",
        "dominant_dosha": "vata",
        "recommended_tastes": [
          "เผ็ดร้อน"
        ]
      },
      {
        "id": "winter",
        "name_th": "เหมันตฤดู (ฤดูหนาว)",
        "solar_path": "โคณวิถี",
        "dominant_dosha": "semha",
        "recommended_tastes": [
          "จืด",
          "เปรี้ยว",
          "สุขุม (ขม)"
        ]
      }
    ],
    "ages_3": [
      {
        "id": "childhood",
        "name_th": "ปฐมวัย",
        "range": "แรกเกิด - 16 ปี",
        "dominant_dosha": "semha",
        "recommended_tastes": [
          "เปรี้ยว",
          "ขม",
          "หวาน"
        ],
        "caution_tastes": [
          "ขมจัด (กดเสมหะ)",
          "จืดในน้ำนม"
        ]
      },
      {
        "id": "adulthood",
        "name_th": "มัชฌิมวัย",
        "range": "16 - 32 ปี",
        "dominant_dosha": "pitta",
        "recommended_tastes": [
          "ขม",
          "เปรี้ยว",
          "ฝาด",
          "เค็ม"
        ],
        "caution_tastes": [
          "เปรี้ยวฝาด",
          "เปรี้ยวเค็ม (ควรหย่อนลด)"
        ]
      },
      {
        "id": "elderly",
        "name_th": "ปัจฉิมวัย",
        "range": "32 ปี - สิ้นอายุขัย",
        "dominant_dosha": "vata (เสมหะ-เหงื่อแทรก)",
        "recommended_tastes": [
          "เผ็ดร้อน",
          "หอมเย็น",
          "ขม",
          "เค็ม",
          "ฝาด"
        ],
        "caution_tastes": [
          "ขมร้อน",
          "เค็มฝาด (ลมกำเริบ)"
        ]
      }
    ],
    "time_cycles_3": {
      "daytime_sun_stimulates_middle_grids": [
        {
          "time": "06:00-10:00",
          "grid": "semha_chalana",
          "name_th": "อุระเสมหะ",
          "recommended_tastes": [
            "เปรี้ยว"
          ]
        },
        {
          "time": "10:00-14:00",
          "grid": "pitta_chalana",
          "name_th": "อพัทธปิตตะ",
          "recommended_tastes": [
            "ขม",
            "เปรี้ยว"
          ]
        },
        {
          "time": "14:00-18:00",
          "grid": "vata_chalana",
          "name_th": "สัตถกวาตะ",
          "recommended_tastes": [
            "เผ็ดร้อน",
            "สุขุม"
          ]
        }
      ],
      "nighttime_moon_stimulates_root_grids": [
        {
          "time": "18:00-22:00",
          "grid": "semha_chati",
          "name_th": "ศอเสมหะ",
          "recommended_tastes": [
            "เปรี้ยว"
          ]
        },
        {
          "time": "22:00-02:00",
          "grid": "pitta_chati",
          "name_th": "พัทธปิตตะ",
          "recommended_tastes": [
            "ขม",
            "เปรี้ยว"
          ]
        },
        {
          "time": "02:00-06:00",
          "grid": "vata_chati",
          "name_th": "หทัยวาตะ",
          "recommended_tastes": [
            "เผ็ดร้อน",
            "สุขุม"
          ]
        }
      ]
    },
    "blood_and_skin_types": [
      {
        "skin_tone": "ผิวขาว",
        "blood_taste": "หวาน",
        "recommended_tastes": [
          "เผ็ดร้อน",
          "ขม"
        ],
        "avoid_tastes": []
      },
      {
        "skin_tone": "ผิวขาวเหลือง",
        "blood_taste": "เปรี้ยว",
        "recommended_tastes": [
          "เค็ม"
        ],
        "avoid_tastes": []
      },
      {
        "skin_tone": "ผิวดำแดง",
        "blood_taste": "เค็ม",
        "recommended_tastes": [
          "ใช้ได้ทุกรส ยกเว้นรสเค็ม"
        ],
        "avoid_tastes": [
          "เค็ม"
        ]
      },
      {
        "skin_tone": "ผิวดำ",
        "blood_taste": "เค็มนักและเย็นพ้นประมาณ (แกนกลางเย็น)",
        "recommended_tastes": [
          "หวาน"
        ],
        "avoid_tastes": []
      }
    ],
    "digestive_fire_4_types": [
      {
        "type": "สมธาตุ (สมปริณามัคคี)",
        "wind_balance": "อโธคมาวาตา = อุทธังคมาวาตา",
        "clinical_note": "ปกติ อิ่มสบาย"
      },
      {
        "type": "วิสมธาตุ (วิสมปริณามัคคี)",
        "wind_balance": "อโธคมาวาตา != อุทธังคมาวาตา",
        "clinical_note": "ลมจุกเสียด แสลงรสหอมเย็น"
      },
      {
        "type": "ติกขธาตุ (ติกขปริณามัคคี)",
        "wind_balance": "อุทธังคมาวาตา > อโธคมาวาตา",
        "clinical_note": "ลมพิษ ลมตีขึ้นบน แสลงรสร้อน"
      },
      {
        "type": "มันทธาตุ (มันทปริณามัคคี)",
        "wind_balance": "อโธคมาวาตา > อุทธังคมาวาตา",
        "clinical_note": "ท้องเสีย ลมป่วง แสลงรสเปรี้ยวและหอมเย็น"
      }
    ],
    "oral_taste_diagnostics": [
      {
        "oral_taste": "ปากหวาน",
        "indicated_pathology": "ไข้เพื่อเสมหะ (ธาตุน้ำกำเริบ)"
      },
      {
        "oral_taste": "ปากฝาด",
        "indicated_pathology": "ไข้เพื่อลม (ธาตุลมเคร่งตึง)"
      },
      {
        "oral_taste": "ปากขม",
        "indicated_pathology": "ไข้เพื่อดี (ระบบปิตตะกำเริบ)"
      }
    ]
  },
  "formula_analysis_rules": {
    "secondary_taste_steering": {
      "rule": "สมุนไพรที่มีรสหลักเหมือนกัน จะพุ่งเป้าไปยังกองสมุฏฐานต่างกันตามรสรอง",
      "examples": [
        {
          "herb": "กัญชา",
          "primary": "เมาเบื่อ",
          "secondary": [
            "ขม"
          ],
          "target_system": "วาตะ (ขับลมจากหทัยวาตะสู่ประสาท 5)"
        },
        {
          "herb": "สุรา",
          "primary": "เมาเบื่อ",
          "secondary": [
            "ขม",
            "หวาน"
          ],
          "target_system": "ปิตตะ/โลหิต (เพิ่มกำลังพัทธปิตตะ)"
        }
      ]
    },
    "macro_vs_micro_vata": {
      "macro_vata_olarikavata": {
        "seat": "ไส้ใหญ่ (อันตัง)",
        "required_taste": "เผ็ดร้อนอย่างหยาบ (พริกไทย ขิง ดีปลี ข่า การบูร)"
      },
      "micro_vata_sukhumavata": {
        "seat": "เส้นเอ็น (นหารู) และศีรษะ",
        "required_taste": "เผ็ดร้อนอย่างละเอียด/กลิ่นหอม หรือหอมเย็น-สุขุม (โกฐทั้ง 9 เทียนทั้ง 9 เกสรดอกไม้)"
      }
    },
    "counter_balancing_patterns": [
      {
        "trigger_taste": "มัน",
        "counter_herb_taste": "เผ็ดร้อน/ร้อน",
        "reason": "ช่วยย่อยวัตถุธาตุรสมัน ป้องกันอพัทธปิตตะทำงานหนักเกินไปและความร้อนแฝง"
      },
      {
        "trigger_taste": "เมาเบื่อ+ขม (เช่น กัญชา)",
        "counter_herb_taste": "เผ็ดร้อน (พริกไทย) + กระสายหวาน (น้ำผึ้ง)",
        "reason": "ขับลมกองหยาบป้องกันลมกองละเอียดกำเริบ และรักษาไฟย่อยอาหารในไส้ใหญ่"
      },
      {
        "trigger_taste": "ขมเย็น (เช่น ฟ้าทะลายโจร)",
        "counter_herb_taste": "ไม่ควรใช้เดี่ยวต่อเนื่อง หรือควรมีตัวยาประคองธาตุไฟ-ลม",
        "reason": "ป้องกันจลนะ-ภินนะของไฟและลมลดลงจนท้องอืด ปลายมือเท้าเย็น"
      }
    ],
    "clear_before_rebuild": "ต้องส่งเสริมภินนะ (ขับมูลธาตุ/โรคเก่า เช่น แทรกยาระบายหรือยาขับปัสสาวะ) เพื่อให้กระบวนการชาติในวงรอบใหม่เกิดขึ้นได้สมบูรณ์",
    "herb_part_potency_ranking": {
      "vegetative_order_strongest_to_mildest": [
        "ราก",
        "แก่น",
        "เปลือกต้น",
        "กระพี้",
        "ใบแก่",
        "ใบอ่อน"
      ],
      "reproductive_order": [
        "ดอกแก่ > ดอกอ่อน",
        "ลูกแก่ > ลูกอ่อน"
      ]
    }
  },
  "sample_formulas_nlem": [
    {
      "formula_id": "nlem_prasachandaeng",
      "name_th": "ยาประสะจันทน์แดง",
      "category": "ยาแก้ไข้ (บัญชียาหลักแห่งชาติ)",
      "primary_target_grids": [
        "pitta_chati",
        "vata_chati"
      ],
      "secondary_target_grids": [
        "vata_phinna",
        "pitta_phinna"
      ],
      "clinical_profile": "ไข้จากพัทธปิตตะ ความร้อนเพิ่มขึ้นบริเวณแกนกลางร่างกาย (ท้องเหนือสะดือ-ทรวงอก) ร้อนในกระหายน้ำ หงุดหงิด โมโหง่าย (กระทบพัทธจิตต์)",
      "herb_roles_by_grid": [
        {
          "grid": "pitta_chati",
          "thermal_role": "เย็น/สุขุม",
          "herbs": [
            "จันทน์แดง",
            "จันทน์เทศ"
          ]
        },
        {
          "grid": "vata_chati",
          "thermal_role": "เย็น (หอมเย็น)",
          "herbs": [
            "เกสรบัวหลวง",
            "บุนนาค",
            "สารภี",
            "มะลิ"
          ]
        },
        {
          "grid": "vata_phinna",
          "thermal_role": "หอมมัน",
          "herbs": [
            "โกฐหัวบัว"
          ]
        },
        {
          "grid": "pitta_phinna",
          "thermal_role": "เย็น/สุขุม",
          "herbs": [
            "รากมะปรางหวาน",
            "รากมะนาว",
            "ฝางเสน",
            "รากเหมือดคน"
          ]
        }
      ]
    },
    {
      "formula_id": "nlem_khiaohom",
      "name_th": "ยาเขียวหอม",
      "category": "ยาแก้ไข้ (บัญชียาหลักแห่งชาติ)",
      "primary_target_grids": [
        "pitta_phinna",
        "vata_chati"
      ],
      "secondary_target_grids": [
        "pitta_chati",
        "vata_phinna"
      ],
      "clinical_profile": "ไข้จากกำเดา (พิษโลหิต) ความร้อนผ่าวทั่วร่างกาย กระทบทั้งรูปขันธ์และนามขันธ์ มีแนวโน้มพิษคั่งค้าง",
      "herb_roles_by_grid": [
        {
          "grid": "pitta_phinna",
          "thermal_role": "เย็น/สุขุมร้อน",
          "herbs": [
            "มหาสดำ",
            "พิษนาศน์",
            "เนระพูสีเทศ",
            "ว่านกลีบแรด",
            "ว่านร่อนทอง"
          ]
        },
        {
          "grid": "pitta_chati",
          "thermal_role": "เย็น/สุขุม",
          "herbs": [
            "จันทน์ขาว",
            "จันทน์แดง"
          ]
        },
        {
          "grid": "vata_chati",
          "thermal_role": "เย็น (หอมเย็น)",
          "herbs": [
            "ดอกสารภี",
            "รากแฝกหอม",
            "ดอกมะลิ",
            "เกสรบัวหลวง",
            "ใบพิมเสน",
            "ดอกบุนนาค",
            "เปราะหอม (กันลมร้อนขึ้นศีรษะ)"
          ]
        },
        {
          "grid": "vata_phinna",
          "thermal_role": "หอมเย็น",
          "herbs": [
            "ใบสันพร้าหอม",
            "ใบผักกระโฉม"
          ]
        }
      ]
    },
    {
      "formula_id": "nlem_chanlila",
      "name_th": "ยาจันทน์ลีลา",
      "category": "ยาแก้ไข้ (บัญชียาหลักแห่งชาติ)",
      "primary_target_grids": [
        "pitta_chati",
        "pitta_chalana",
        "semha_phinna"
      ],
      "secondary_target_grids": [
        "pitta_phinna",
        "vata_phinna"
      ],
      "clinical_profile": "ไข้จากอพัทธปิตตะ (สังสรณโลหิต) มีอาการตามระยางค์ ปลายมือ ปลายเท้า ศีรษะ ปวดศีรษะ สะท้านร้อนสะท้านหนาว",
      "herb_roles_by_grid": [
        {
          "grid": "pitta_chati",
          "thermal_role": "เย็น",
          "herbs": [
            "จันทน์แดง",
            "จันทน์ขาว"
          ]
        },
        {
          "grid": "pitta_chalana",
          "thermal_role": "สุขุม",
          "herbs": [
            "กระดอม",
            "โกฐสอ",
            "โกฐเขมา"
          ]
        },
        {
          "grid": "pitta_phinna",
          "thermal_role": "สุขุมเย็น",
          "herbs": [
            "บอระเพ็ด"
          ]
        },
        {
          "grid": "vata_phinna",
          "thermal_role": "เย็น",
          "herbs": [
            "พิมเสน"
          ]
        },
        {
          "grid": "semha_phinna",
          "thermal_role": "สุขุมร้อน",
          "herbs": [
            "รากปลาไหลเผือก"
          ]
        }
      ]
    },
    {
      "formula_id": "nlem_harak",
      "name_th": "ยาห้าราก (เบญจโลกวิเชียร)",
      "category": "ยาแก้ไข้ (บัญชียาหลักแห่งชาติ)",
      "primary_target_grids": [
        "pitta_phinna",
        "semha_phinna"
      ],
      "secondary_target_grids": [],
      "clinical_profile": "ไข้พิษ ไข้กำเดา ความร้อนสูงและพิษคั่งค้างทั่วกาย ต้องการดึงพิษจากผิวหนังกลับลงท้องและขับออกทางคูถเสมหะ (กระทุ้งพิษ-แปร-ครอบไข้)",
      "herb_roles_by_grid": [
        {
          "grid": "pitta_phinna",
          "thermal_role": "สุขุม/เย็น (จืดขม ขมฝาด)",
          "herbs": [
            "รากย่านาง",
            "รากคนทา",
            "รากชิงชี่",
            "รากมะเดื่อชุมพร",
            "รากเท้ายายม่อม"
          ]
        },
        {
          "grid": "semha_phinna",
          "thermal_role": "เย็น/สุขุม",
          "herbs": [
            "รากมะเดื่อชุมพร",
            "รากชิงชี่",
            "รากเท้ายายม่อม"
          ]
        }
      ]
    }
  ],
  "formula_analyzer_input_template": {
    "formula_name": "ชื่อตำรับยาที่ต้องการวิเคราะห์",
    "patient_context": {
      "age_group": "childhood | adulthood | elderly",
      "season": "summer | rainy | winter",
      "skin_blood_type": "ผิวขาว | ผิวขาวเหลือง | ผิวดำแดง | ผิวดำ",
      "dominant_symptom_grids": [
        "pitta_chati",
        "vata_chati"
      ],
      "condition_state": "excess | deficient",
      "existing_red_flags": [
        "โรคหัวใจพิการ",
        "ตั้งครรภ์",
        "ท้องผูก"
      ]
    },
    "ingredients": [
      {
        "herb_name": "ตัวอย่าง: รากชะเอมเทศ",
        "plant_part": "ราก",
        "weight_grams": 15,
        "primary_taste_id": "sweet",
        "secondary_taste_ids": [
          "bitter"
        ],
        "target_grid_ids": [
          "pitta_chati",
          "vata_chati"
        ]
      }
    ],
    "calculation_logic_hint": {
      "weighted_thermal_index": "sum(weight_grams * tastes_10_matrix[primary_taste_id].thermal_score) / sum(weight_grams)",
      "grid_coverage_map": "aggregate weight_grams grouped by target_grid_ids across somutthan_12_grid",
      "red_flag_check": "intersect patient_context.existing_red_flags with tastes_10_matrix[primary_taste_id].contraindications_red_flags"
    }
  },
  "herb_library": [
    {
      "id": "cha_em_thet",
      "name_th": "รากชะเอมเทศ",
      "plant_part": "ราก",
      "primary_taste_id": "sweet",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "pitta_chati",
        "vata_chati",
        "pitta_phinna"
      ],
      "note": "แก้โลหิตเน่าในอุทร เจริญหทัยวาตะ แก้กำเดา คอแห้ง"
    },
    {
      "id": "hua_hom",
      "name_th": "หัวหอม",
      "plant_part": "หัว/เหง้า",
      "primary_taste_id": "sweet",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chati",
        "pitta_chalana",
        "vata_chalana"
      ],
      "note": "เจริญไฟธาตุ แก้ลมพรรดึก แก้กำเดา"
    },
    {
      "id": "nam_phueng",
      "name_th": "น้ำผึ้ง",
      "plant_part": "น้ำกระสาย/วัตถุธาตุ",
      "primary_taste_id": "sweet",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "pathawi_chati",
        "pathawi_chalana",
        "pitta_chati"
      ],
      "note": "น้ำรสหวานที่มีโอชะดีที่สุด สมานแผล บำรุงธาตุ"
    },
    {
      "id": "nam_oi",
      "name_th": "น้ำอ้อย/ขัณฑสกร",
      "plant_part": "น้ำกระสาย/วัตถุธาตุ",
      "primary_taste_id": "sweet",
      "secondary_taste_ids": [
        "bland"
      ],
      "target_grid_ids": [
        "semha_chati",
        "semha_chalana",
        "semha_phinna"
      ],
      "note": "เจริญเสมหะ ขับปัสสาวะ แก้หืดไอ อาเจียน"
    },
    {
      "id": "plueak_khae",
      "name_th": "เปลือกแค",
      "plant_part": "เปลือกต้น",
      "primary_taste_id": "astringent",
      "secondary_taste_ids": [
        "salty"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna",
        "pathawi_phinna"
      ],
      "note": "ลดจลนะ-ภินนะวาตะ ปิดธาตุ"
    },
    {
      "id": "plueak_mokman",
      "name_th": "เปลือกโมกมัน",
      "plant_part": "เปลือกต้น",
      "primary_taste_id": "astringent",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "pitta_phinna",
        "pathawi_phinna"
      ],
      "note": "แก้ลงท้อง จุกเสียด แก้กำเดา โลหิตและเสมหะ"
    },
    {
      "id": "sisiat",
      "name_th": "สีเสียดเทศ/ไทย",
      "plant_part": "แก่น/ยาง",
      "primary_taste_id": "astringent",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chalana",
        "pathawi_phinna"
      ],
      "note": "ปิดธาตุ แก้ท้องร่วง สมานแผล"
    },
    {
      "id": "kot_namtao",
      "name_th": "โกฐน้ำเต้า",
      "plant_part": "ราก/เหง้า",
      "primary_taste_id": "astringent",
      "secondary_taste_ids": [
        "oily"
      ],
      "target_grid_ids": [
        "vata_phinna",
        "semha_phinna",
        "pathawi_phinna"
      ],
      "note": "ถ่ายเองปิดเอง ขับลมลงคูถทวาร แก้ริดสีดวง"
    },
    {
      "id": "fang_sen",
      "name_th": "ฝางเสน",
      "plant_part": "แก่น",
      "primary_taste_id": "astringent",
      "secondary_taste_ids": [
        "sweet"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "pitta_chalana"
      ],
      "note": "ลดความร้อนกำเดา บำรุงโลหิต"
    },
    {
      "id": "nga_dam",
      "name_th": "งาดำ",
      "plant_part": "เมล็ด/ลูกแก่",
      "primary_taste_id": "oily",
      "secondary_taste_ids": [
        "astringent",
        "sweet"
      ],
      "target_grid_ids": [
        "pitta_chalana",
        "pathawi_chalana"
      ],
      "note": "บำรุงกำลัง ให้ความอบอุ่นชั้นใน รสฝาดหวานคุมไฟ"
    },
    {
      "id": "kot_huabua",
      "name_th": "โกฐหัวบัว",
      "plant_part": "ราก/เหง้า",
      "primary_taste_id": "oily",
      "secondary_taste_ids": [
        "aromatic_cool"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna"
      ],
      "note": "กระจายลมทั้งปวง แก้ลมกองริดสีดวงทวาร"
    },
    {
      "id": "kaen_kankrao",
      "name_th": "แก่นกันเกรา",
      "plant_part": "แก่น",
      "primary_taste_id": "oily",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "pitta_chalana",
        "pathawi_chalana",
        "vata_chalana"
      ],
      "note": "บำรุงธาตุ ยาอายุวัฒนะ รสฝาดคุมไฟและลม"
    },
    {
      "id": "kaen_son",
      "name_th": "แก่นสน",
      "plant_part": "แก่น",
      "primary_taste_id": "oily",
      "secondary_taste_ids": [
        "bitter",
        "pungent_hot"
      ],
      "target_grid_ids": [
        "pathawi_chalana",
        "vata_phinna"
      ],
      "note": "บำรุงน้ำมันในกระดูก แก้จิตฟุ้งซ่าน กระจายลม"
    },
    {
      "id": "ngueak_plamo",
      "name_th": "เหงือกปลาหมอ",
      "plant_part": "ทั้งต้น",
      "primary_taste_id": "salty",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chalana",
        "semha_chalana",
        "semha_phinna"
      ],
      "note": "แก้โรคผิวหนัง ผื่นคัน รักษากายประสาท"
    },
    {
      "id": "kluea_sinthao",
      "name_th": "เกลือสินเธาว์",
      "plant_part": "ธาตุวัตถุ",
      "primary_taste_id": "salty",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chalana",
        "semha_chalana",
        "pathawi_phinna"
      ],
      "note": "แก้พรรดึก จุกเสียด แก้ไข้กำเดา"
    },
    {
      "id": "samae_thale",
      "name_th": "แสมทะเล",
      "plant_part": "แก่น",
      "primary_taste_id": "salty",
      "secondary_taste_ids": [
        "astringent",
        "bitter"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "semha_chalana",
        "pitta_phinna"
      ],
      "note": "แก้ลมในกระดูก แก้กษัย ขับโลหิต"
    },
    {
      "id": "nam_manao",
      "name_th": "น้ำมะนาว",
      "plant_part": "น้ำกระสาย/ลูกแก่",
      "primary_taste_id": "sour",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "semha_chati",
        "semha_chalana",
        "pitta_phinna"
      ],
      "note": "กัดเสมหะ ฟอกโลหิต แก้รัตตปิตตะ"
    },
    {
      "id": "makhampom",
      "name_th": "ลูกมะขามป้อม",
      "plant_part": "ลูกแก่",
      "primary_taste_id": "sour",
      "secondary_taste_ids": [
        "astringent",
        "sweet"
      ],
      "target_grid_ids": [
        "semha_chalana",
        "pathawi_phinna",
        "pathawi_chati"
      ],
      "note": "แก้พรรดึก พยาธิกองเสมหะ บำรุงเนื้อ"
    },
    {
      "id": "makham_piak",
      "name_th": "เนื้อในมะขาม",
      "plant_part": "ลูกแก่",
      "primary_taste_id": "sour",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "semha_chalana",
        "semha_phinna",
        "pathawi_phinna"
      ],
      "note": "ฟอกขับโลหิต ระบายอุจจาระธาตุ"
    },
    {
      "id": "rak_somkung",
      "name_th": "รากส้มกุ้งทั้ง 2",
      "plant_part": "ราก",
      "primary_taste_id": "sour",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chalana",
        "semha_chalana"
      ],
      "note": "ถ่ายเส้นเอ็น แก้ช้ำใน กัดเสมหะและโลหิต"
    },
    {
      "id": "chan_daeng",
      "name_th": "จันทน์แดง",
      "plant_part": "แก่น",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "bland"
      ],
      "target_grid_ids": [
        "pitta_chati",
        "vata_chati",
        "pitta_phinna"
      ],
      "note": "แก้ไข้เพื่อดี ดับพิษไข้ ทำใจชุ่มชื้น"
    },
    {
      "id": "chan_khao",
      "name_th": "จันทน์ขาว",
      "plant_part": "แก่น",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "aromatic_cool"
      ],
      "target_grid_ids": [
        "pitta_chati",
        "vata_chati"
      ],
      "note": "ลดความร้อนพัทธปิตตะ บำรุงหัวใจ"
    },
    {
      "id": "boraphet",
      "name_th": "เถาบอระเพ็ด",
      "plant_part": "เถา/ลำต้น",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chati",
        "pitta_chalana",
        "pitta_phinna"
      ],
      "note": "แก้ไข้พิษ ไข้กาฬ บำรุงธาตุไฟ แก้ร้อนใน"
    },
    {
      "id": "rak_plalai_phueak",
      "name_th": "รากปลาไหลเผือก",
      "plant_part": "ราก",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "intoxicating_toxic"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "semha_phinna"
      ],
      "note": "ถ่ายพิษ ถ่ายฝีในท้อง ตัดไข้ทุกชนิด"
    },
    {
      "id": "kot_so",
      "name_th": "โกฐสอ",
      "plant_part": "ราก/เหง้า",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "oily"
      ],
      "target_grid_ids": [
        "pitta_chalana",
        "vata_chati"
      ],
      "note": "แก้ไข้จับ หืดหอบไอ ทำหัวใจชุ่มชื้น"
    },
    {
      "id": "kot_khamao",
      "name_th": "โกฐเขมา",
      "plant_part": "ราก/เหง้า",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "aromatic_cool"
      ],
      "target_grid_ids": [
        "pitta_chalana",
        "vata_chalana"
      ],
      "note": "ปรับอพัทธปิตตะ แก้ไข้ ขับลม"
    },
    {
      "id": "kradom",
      "name_th": "ลูกกระดอม",
      "plant_part": "ลูกแก่",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chalana",
        "pitta_chati"
      ],
      "note": "แก้ไข้เพื่อดี บำรุงน้ำดี เจริญอาหาร"
    },
    {
      "id": "rak_khontha",
      "name_th": "รากคนทา",
      "plant_part": "ราก",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "pitta_phinna"
      ],
      "note": "แก้ไข้เส้น ไข้พิษ ขับพิษไข้หัว"
    },
    {
      "id": "rak_chingchi",
      "name_th": "รากชิงชี่",
      "plant_part": "ราก",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_phinna",
        "semha_phinna",
        "vata_chalana"
      ],
      "note": "ขับลมภายใน แก้ไข้เพื่อดีและโลหิต"
    },
    {
      "id": "fa_thalai_chon",
      "name_th": "ฟ้าทะลายโจร",
      "plant_part": "ใบแก่",
      "primary_taste_id": "bitter",
      "secondary_taste_ids": [
        "bland"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "pitta_chalana"
      ],
      "note": "ขมเย็น ลดไข้เจ็บคอ (ใช้เดี่ยวต่อเนื่องเสี่ยงกดไฟ-ลม ท้องอืด มือเท้าเย็น)"
    },
    {
      "id": "kancha",
      "name_th": "กัญชา",
      "plant_part": "ใบแก่",
      "primary_taste_id": "intoxicating_toxic",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "vata_chati",
        "vata_phinna"
      ],
      "note": "รสรองขมเด่นทางวาตะ ขับสุขุมวาตะ ควรมีพริกไทย+น้ำผึ้งประกอบ"
    },
    {
      "id": "khanthong_phayabat",
      "name_th": "เนื้อไม้ขันทองพยาบาท",
      "plant_part": "แก่น",
      "primary_taste_id": "intoxicating_toxic",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "vata_phinna",
        "pathawi_phinna"
      ],
      "note": "แก้ลมเป็นพิษ ประดง พิษในกระดูก โรคผิวหนัง"
    },
    {
      "id": "ya_dam",
      "name_th": "ยาดำ",
      "plant_part": "ยาง",
      "primary_taste_id": "intoxicating_toxic",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "pitta_chalana",
        "semha_phinna",
        "pathawi_phinna"
      ],
      "note": "ขับน้ำดี ถ่ายพรรดึก ถ่ายลมลงเบื้องต่ำ"
    },
    {
      "id": "maha_sadam",
      "name_th": "มหาสดำ",
      "plant_part": "ราก/หัว",
      "primary_taste_id": "intoxicating_toxic",
      "secondary_taste_ids": [
        "bland"
      ],
      "target_grid_ids": [
        "pitta_phinna"
      ],
      "note": "ดับพิษไข้ พิษโลหิตในยาเขียวหอม"
    },
    {
      "id": "phit_nat",
      "name_th": "พิษนาศน์",
      "plant_part": "ราก",
      "primary_taste_id": "intoxicating_toxic",
      "secondary_taste_ids": [
        "bland"
      ],
      "target_grid_ids": [
        "pitta_phinna"
      ],
      "note": "แก้พิษไข้ พิษสัตว์กัดต่อย"
    },
    {
      "id": "phrik_thai",
      "name_th": "พริกไทย",
      "plant_part": "ลูกแก่",
      "primary_taste_id": "pungent_hot",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna",
        "pitta_chalana"
      ],
      "note": "ขับลมกองหยาบ แก้ลมในอก เจริญไฟธาตุ"
    },
    {
      "id": "khing_sot",
      "name_th": "ขิงสด",
      "plant_part": "ราก/เหง้า",
      "primary_taste_id": "pungent_hot",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna",
        "pitta_chalana"
      ],
      "note": "ยาประจำอากาศธาตุ กระจายลมในกองไฟธาตุ แก้พรรดึก จุกเสียด"
    },
    {
      "id": "mahahiang",
      "name_th": "มหาหิงคุ์",
      "plant_part": "ยาง",
      "primary_taste_id": "pungent_hot",
      "secondary_taste_ids": [
        "intoxicating_toxic"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna",
        "semha_chalana"
      ],
      "note": "แก้พรรดึก จุกเสียด ท้องอืด แก้อชิณโรค 4"
    },
    {
      "id": "thian_yaowaphani",
      "name_th": "เทียนเยาวภาณี",
      "plant_part": "เมล็ด/ลูกแก่",
      "primary_taste_id": "pungent_hot",
      "secondary_taste_ids": [
        "aromatic_cool"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "semha_chalana"
      ],
      "note": "หอมร้อน กระจายลมในท้องและเสมหะ"
    },
    {
      "id": "karabun",
      "name_th": "การบูร",
      "plant_part": "ธาตุวัตถุ",
      "primary_taste_id": "pungent_hot",
      "secondary_taste_ids": [
        "aromatic_cool"
      ],
      "target_grid_ids": [
        "vata_chalana",
        "vata_phinna",
        "pitta_chalana"
      ],
      "note": "ช่วยย่อยอาหาร แก้ลมจุกเสียด หืดไอ"
    },
    {
      "id": "keson_bualuang",
      "name_th": "เกสรบัวหลวง",
      "plant_part": "ดอกแก่",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "vata_chati",
        "pitta_chati",
        "pathawi_chati"
      ],
      "note": "บำรุงตับ ปอด หัวใจ น้ำเลี้ยงหัวใจ"
    },
    {
      "id": "dok_saraphi",
      "name_th": "ดอกสารภี",
      "plant_part": "ดอกแก่",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chati",
        "pitta_chati"
      ],
      "note": "ล้อมตับดับพิษ ทำดวงจิตชุ่มชื้น"
    },
    {
      "id": "dok_phikun",
      "name_th": "ดอกพิกุล",
      "plant_part": "ดอกแก่",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chati",
        "pitta_chati",
        "pitta_phinna"
      ],
      "note": "บำรุงดวงจิต แก้ไข้ แก้ลม เสมหะ โลหิต"
    },
    {
      "id": "dok_mali",
      "name_th": "ดอกมะลิ",
      "plant_part": "ดอกแก่",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chati",
        "pathawi_chati"
      ],
      "note": "บำรุงหัวใจ แก้ร้อนใน กระหายน้ำ"
    },
    {
      "id": "dok_bunnak",
      "name_th": "ดอกบุนนาค",
      "plant_part": "ดอกแก่",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chati",
        "pitta_chati"
      ],
      "note": "บำรุงโลหิต บำรุงหัวใจ แก้ลมวิงเวียน"
    },
    {
      "id": "phimsen",
      "name_th": "พิมเสนเกล็ด",
      "plant_part": "ธาตุวัตถุ",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "vata_chati",
        "vata_phinna"
      ],
      "note": "บำรุงหัวใจ กระจายลมสุมนาวาตะ"
    },
    {
      "id": "pro_hom",
      "name_th": "เปราะหอม",
      "plant_part": "หัว/เหง้า",
      "primary_taste_id": "aromatic_cool",
      "secondary_taste_ids": [
        "pungent_hot"
      ],
      "target_grid_ids": [
        "vata_chati",
        "vata_phinna"
      ],
      "note": "ป้องกันลมร้อน (พิษวาตะ) ตีขึ้นกระทบศีรษะ"
    },
    {
      "id": "rak_yakha",
      "name_th": "รากหญ้าคา",
      "plant_part": "ราก",
      "primary_taste_id": "bland",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "semha_chalana",
        "semha_phinna",
        "pitta_chalana"
      ],
      "note": "ขับปัสสาวะ แก้ร้อนใน บำรุงไต แก้ดีซ่าน"
    },
    {
      "id": "wan_klipraet",
      "name_th": "ว่านกลีบแรด",
      "plant_part": "หัว/เหง้า",
      "primary_taste_id": "bland",
      "secondary_taste_ids": [],
      "target_grid_ids": [
        "pitta_chalana",
        "pitta_phinna",
        "semha_phinna"
      ],
      "note": "ลดจลนะอพัทธปิตตะ แก้ไข้ ขับปัสสาวะ"
    },
    {
      "id": "rak_yanang",
      "name_th": "รากย่านาง",
      "plant_part": "ราก",
      "primary_taste_id": "bland",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "semha_phinna"
      ],
      "note": "ดับพิษร้อน ถอนพิษไข้ในยาห้าราก"
    },
    {
      "id": "rak_maduea",
      "name_th": "รากมะเดื่อชุมพร",
      "plant_part": "ราก",
      "primary_taste_id": "bland",
      "secondary_taste_ids": [
        "astringent"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "semha_phinna"
      ],
      "note": "แก้ไข้ กระทุ้งพิษ ระบายทางคูถเสมหะ"
    },
    {
      "id": "rak_thaoyaimom",
      "name_th": "รากเท้ายายม่อม",
      "plant_part": "ราก",
      "primary_taste_id": "bland",
      "secondary_taste_ids": [
        "bitter"
      ],
      "target_grid_ids": [
        "pitta_phinna",
        "semha_phinna"
      ],
      "note": "แก้ไข้พิษ ไข้กำเดา ขับพิษเสมหะ"
    }
  ]
};
