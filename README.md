# TTM 10-Taste & 12-Somutthan Formula Analyzer Kit

ชุดโค้ดและฐานข้อมูลสำหรับวิเคราะห์ตำรับยาสมุนไพรไทย 2 มิติ (สรรพคุณ + สมดุล 12 กองพิกัดสมุฏฐาน 7 มิติ) และจำลองการยักยา

## โครงสร้างไฟล์ภายในชุด
- `index.html` : เว็บแอปพลิเคชันแบบ Standalone PWA (เปิดใช้งานผ่านเบราว์เซอร์ได้ทันที หรืออัปโหลดขึ้น GitHub Pages)
- `db.js` : ฐานข้อมูลรสยา 10, 12 กองพิกัดสมุฏฐาน, ธาตุเจ้าเรือน 7 มิติ และคลังสมุนไพร 52 ชนิด (รูปแบบ JS พร้อมใช้งานออฟไลน์)
- `analyzer.js` : เครื่องยนต์คำนวณวิเคราะห์ตำรับยา (JavaScript Class `TTMFormulaAnalyzer`)
- `analyzer.py` : เครื่องยนต์คำนวณวิเคราะห์ตำรับยา (Python Module + CLI)
- `ttm_10_tastes_formula_analysis_db.json` : ฐานข้อมูลดิบในรูปแบบ JSON
- `manifest.json` และ `sw.js` : ไฟล์สำหรับติดตั้งเป็น PWA บนมือถือ

## วิธีใช้งาน
1. **ใช้งานบนเครื่อง (Offline):** แตกไฟล์ ZIP แล้วดับเบิลคลิกเปิด `index.html` ด้วย Chrome/Edge ได้ทันที
2. **อัปโหลดขึ้น GitHub Pages:** อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์ขึ้น Repository แล้วเปิดใช้งาน GitHub Pages ที่ Branch `main`
3. **ใช้งานผ่าน Python:** รันคำสั่ง `python3 analyzer.py` หรือ `from analyzer import TTMFormulaAnalyzer`
