# Resources API v1
สถานะ: PROPOSED
Resource: id, code, name, isActive, createdAt (ISO 8601 string)
Error: {"error":{"code":"...","message":"..."}}

GET /api/v1/resources — 200 {data: Resource[]} เรียงตาม code; รายการว่างได้
GET /api/v1/resources/:id — 200 {data: Resource}; 404 เมื่อไม่พบ
POST /api/v1/resources — รับ code, name; 201 เมื่อสร้าง; 409 code ซ้ำ; 422 ข้อมูลไม่ถูกต้อง
PUT /api/v1/resources/:id — รับ code, name, isActive; 200 เมื่อแก้; 404, 409 หรือ 422 ตามกรณี
DELETE /api/v1/resources/:id — 200 {data: {id, deleted: true}}; 404 เมื่อไม่พบ

Acceptance criteria: ระบุสถานการณ์ ข้อมูลเข้า และ response ที่คาดสำหรับแต่ละ operation
ข้อเสนอนี้ใช้ resources ตาม schema Week 5 และยังต้องตรวจผลจริงก่อนรับรอง
ตัวอย่างงานฉบับเต็ม — mini-ecommerce (ข้อมูลสมมติสำหรับศึกษา)
ไฟล์: docs/contracts/resources.v1.md

# Resources API v1 — mini-ecommerce
สถานะ: PROPOSED
ขอบเขต: จัดการรายการสินค้า โดยใช้ resources ตาม CRUD plan สำหรับโจทย์ฝึก

## Resource
{
  "id": "r001",
  "code": "E-USB-C",
  "name": "USB-C Adapter",
  "isActive": true,
  "createdAt": "2026-01-01T09:00:00.000Z"
}

id เป็น string ที่ server สร้าง; createdAt เป็นวันเวลาแบบ ISO 8601 string
code ต้องไม่ซ้ำ และ code กับ name ต้องไม่ว่างหลัง trim

## Error response
{
  "error": {
    "code": "CODE_ALREADY_EXISTS",
    "message": "Code already exists"
  }
}
ตัวอย่าง error code: NOT_FOUND, CODE_ALREADY_EXISTS, VALIDATION_ERROR

## GET /api/v1/resources
Request: ไม่ต้องส่ง body
Response 200:
{
  "data": [
    {
      "id": "r001",
      "code": "E-USB-C",
      "name": "USB-C Adapter",
      "isActive": true,
      "createdAt": "2026-01-01T09:00:00.000Z"
    }
  ]
}
Acceptance criteria:
- เมื่อมีข้อมูล ให้คืนรายการเรียง code จากน้อยไปมาก
- เมื่อไม่มีข้อมูล ให้ตอบ 200 พร้อม {"data": []}

## GET /api/v1/resources/:id
Request ตัวอย่าง: GET /api/v1/resources/r001
Response 200: {"data": {"id": "r001", "code": "E-USB-C", "name": "USB-C Adapter", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อพบ id ให้ตอบ 200 พร้อม resource ที่ตรงกัน
- เมื่อไม่พบ id ให้ตอบ 404 พร้อม error.code เป็น NOT_FOUND

## POST /api/v1/resources
Request body:
{
  "code": "E-USB-C",
  "name": "USB-C Adapter"
}
Response 201: {"data": {"id": "r001", "code": "E-USB-C", "name": "USB-C Adapter", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อข้อมูลถูกต้อง ให้สร้าง 1 รายการ ตอบ 201 และ server กำหนด id, createdAt และ isActive เป็น true
- เมื่อ code หรือ name ว่างหลัง trim ให้ตอบ 422 และไม่เพิ่มรายการ
- เมื่อ code ซ้ำ ให้ตอบ 409 พร้อม error.code เป็น CODE_ALREADY_EXISTS และไม่เพิ่มรายการ

## PUT /api/v1/resources/:id
Request ตัวอย่าง: PUT /api/v1/resources/r001
Request body:
{
  "code": "E-USB-C",
  "name": "USB-C Adapter 2m",
  "isActive": true
}
Response 200: {"data": {"id": "r001", "code": "E-USB-C", "name": "USB-C Adapter 2m", "isActive": true, "createdAt": "2026-01-01T09:00:00.000Z"}}
Acceptance criteria:
- เมื่อพบ id และข้อมูลถูกต้อง ให้แทนค่า code, name และ isActive แล้วตอบ 200 พร้อมข้อมูลหลังแก้ไข
- เมื่อไม่พบ id ให้ตอบ 404; เมื่อ code ซ้ำกับรายการอื่นให้ตอบ 409; เมื่อข้อมูลไม่ถูกต้องให้ตอบ 422

## DELETE /api/v1/resources/:id
Request ตัวอย่าง: DELETE /api/v1/resources/r001
Response 200: {"data": {"id": "r001", "deleted": true}}
Acceptance criteria:
- เมื่อพบ id ให้ลบรายการและตอบ 200 พร้อม id และ deleted: true
- เมื่อไม่พบ id ให้ตอบ 404 พร้อม error.code เป็น NOT_FOUND

___
| สถานการณ์: `POST` เพิ่มสินค้า | ผลที่คาด |
| :--- | :--- |
| ส่ง `code` และ `name` ถูกต้อง | เพิ่มสินค้า 1 รายการ และตอบ 201 |
| ส่ง `code` ที่มีอยู่แล้ว | ไม่เพิ่มสินค้า และตอบ 409 |
| ส่ง `code` ว่างหรือมีแต่ช่องว่าง | ไม่เพิ่มสินค้า และตอบ 422 |
___

