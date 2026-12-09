## Products API v1 — mini-ecommerce

สถานะ: PROPOSED
ขอบเขต: จัดการรายการสินค้า (products) ใน mini-ecommerce สำหรับโจทย์ฝึก

## Resource
```json
{
  "id": "notebook",
  "name": "สมุดบันทึก",
  "priceSatang": 12900,
  "available": true
}  
```

- id เป็น string ที่ไม่ว่างหลัง trim และไม่ซ้ำกัน

- name เป็น string ที่ไม่ว่างหลัง trim

- priceSatang เป็นจำนวนเต็ม (integer) หน่วยสตางค์ มากกว่าหรือเท่ากับ 0

- available เป็น boolean (true หรือ false)

 ## Error response
 ```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input"
  }
}
```

## ตารางภาพรวม API
| Method | Path | Request | Response (สำเร็จ) | Error Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/catalog/products` | query (optional): `available` | `200` `{ "data": Product[] }` | `422` |
| `GET` | `/api/v1/catalog/products/:id` | path: `id` | `200` `{ "data": Product }` | `404` |
| `POST` | `/api/v1/catalog/products` | body: `{ id, name, priceSatang, available }` | `201` `{ "data": Product }` | `409`, `422` |
| `PUT` | `/api/v1/catalog/products/:id` | path: `id`, body: `{ name, priceSatang, available }` | `200` `{ "data": Product }` | `404`, `422` |
| `DELETE` | `/api/v1/catalog/products/:id` | path: `id` | `200` `{ "data": { id, deleted: true } }` | `404` |

## GET /api/v1/catalog/products
Request: ไม่ต้องส่ง body (รองรับ query parameter ?available=true หรือ ?available=false)
Response 200:
```json
{
  "data": [
    {
      "id": "notebook",
      "name": "สมุดบันทึก",
      "priceSatang": 12900,
      "available": true
    },
    {
      "id": "pen",
      "name": "ปากกาสีน้ำเงิน",
      "priceSatang": 2500,
      "available": false
    }
  ]
}
```

| สถานการณ์: GET รายการสินค้า | ผลที่คาด |
| :--- | :--- |
| ไม่ส่ง query `available` | ได้รายการสินค้าทั้งหมด และตอบ `200` |
| ส่ง `?available=true` หรือ `?available=false` | ได้เฉพาะสินค้าที่ตรงตามสถานะ และตอบ `200` |
| ไม่มีข้อมูลสินค้าในระบบ | ได้ array ว่าง `{"data": []}` และตอบ `200` |
| ส่งค่า `available` ที่ไม่ใช่ boolean (เช่น `?available=yes`) | ไม่คืนข้อมูลผิดพลาด และตอบ `422` (`VALIDATION_ERROR`) |


## GET /api/v1/catalog/products/:id
Request ตัวอย่าง: GET /api/v1/catalog/products/notebook
Response 200: 
```json
{
  "data": {
    "id": "notebook",
    "name": "สมุดบันทึก",
    "priceSatang": 12900,
    "available": true
  }
}
```

| สถานการณ์: GET สินค้าตาม id | ผลที่คาด |
| :--- | :--- |
| ส่ง `id` ที่มีอยู่จริง | ได้ข้อมูลสินค้าที่ตรงกับ `id` และตอบ `200` |
| ส่ง `id` ที่ไม่พบในระบบ | ไม่พบข้อมูล และตอบ `404` (`NOT_FOUND`) |


## POST /api/v1/catalog/products
Request body:
```json
{
  "id": "notebook",
  "name": "สมุดบันทึก",
  "priceSatang": 12900,
  "available": true
}
```
Response 201: 
```json
{
  "data": {
    "id": "notebook",
    "name": "สมุดบันทึก",
    "priceSatang": 12900,
    "available": true
  }
}
```

| สถานการณ์: POST เพิ่มสินค้า | ผลที่คาด |
| :--- | :--- |
| ส่งข้อมูลครบและถูกต้อง (`id`, `name`, `priceSatang`, `available`) | เพิ่มสินค้า 1 รายการ และตอบ `201` |
| ส่ง `id` ที่มีอยู่แล้ว | ไม่เพิ่มสินค้า และตอบ `409` (`PRODUCT_ID_ALREADY_EXISTS`) |
| ส่ง `id` หรือ `name` ว่าง/มีแต่ช่องว่าง หรือ `priceSatang` ติดลบ / `available` ไม่ใช่ boolean | ไม่เพิ่มสินค้า และตอบ `422` (`VALIDATION_ERROR`) |


## PUT /api/v1/catalog/products/:id
Request body:
```json
{
  "name": "สมุดบันทึกปกแข็ง",
  "priceSatang": 15000,
  "available": false
}
```

Response 200: 
```json
{
  "data": {
    "id": "notebook",
    "name": "สมุดบันทึกปกแข็ง",
    "priceSatang": 15000,
    "available": false
  }
}
```
| สถานการณ์: PUT แก้ไขสินค้า | ผลที่คาด |
| :--- | :--- |
| ส่ง `id` ที่มีอยู่จริง และข้อมูลถูกต้อง | อัปเดตข้อมูลสินค้า และตอบ `200` |
| ส่ง `id` ที่ไม่พบในระบบ | ไม่แก้ไขข้อมูล และตอบ `404` (`NOT_FOUND`) |
| ส่งข้อมูลไม่ถูกต้องตามเงื่อนไข | ไม่แก้ไขข้อมูล และตอบ `422` (`VALIDATION_ERROR`) |


## DELETE /api/v1/catalog/products/:id
Request ตัวอย่าง: DELETE /api/v1/catalog/products/notebook
Response 200: 
```json
{
  "data": {
    "id": "notebook",
    "deleted": true
  }
}
```

| สถานการณ์: DELETE ลบสินค้า | ผลที่คาด |
| :--- | :--- |
| ส่ง `id` ที่มีอยู่จริง | ลบสินค้า 1 รายการ และตอบ `200` พร้อม `{"data": {"id": "...", "deleted": true}}` |
| ส่ง `id` ที่ไม่พบในระบบ | ไม่ลบข้อมูล และตอบ `404` (`NOT_FOUND`) |












