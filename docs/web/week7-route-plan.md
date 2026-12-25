# แผนหน้าเว็บ Week 7
## Route plan
| URL | ไฟล์หน้า | เมนูร่วม / layout | แหล่งข้อมูล | สิ่งที่คาดว่าเห็น |
| --- | --- | --- | --- | --- |
| /week7 | web/src/routes/week7/+page.svelte | +layout.svelte | web/static/week7/resources.json | รายการข้อมูล 2 ชิ้น (USB-C Adapter, Wireless Keyboard) และปุ่มทดลอง |
| /week7/account | web/src/routes/week7/account/+page.svelte | +layout.svelte | ไม่มีข้อมูลรายการ | ข้อความตัวอย่างหน้าบัญชี (ไม่มีข้อมูลผู้ใช้หรือ session จริง) |

## Page outline
- /week7: เมนู, ชื่อหน้า, รายการข้อมูล, ปุ่มทดลอง
- /week7/account: เมนู, ชื่อหน้าบัญชี และข้อความบัญชีตัวอย่าง

## DOM map
- /week7: `nav` และลิงก์เมนู (จาก layout); `main` มี `h1` (หัวข้อหน้า), `ul` ที่มี `li` (รายการข้อมูล), `button` (ปุ่มทดลอง) และ `p` (ข้อความสถานะ)
- /week7/account: เมนูจาก layout (`nav`, `a`); `main` มี `h1` และ `p`(ข้อความบัญชีตัวอย่าง)

## คำอธิบายแผน
- หน้าบัญชีอยู่ในโฟลเดอร์ใด: โฟลเดอร์ `account` ภายใต้ `web/src/routes/week7` (ไฟล์ `web/src/routes/week7/account/+page.svelte`) ซึ่งแมปเป็น URL `/week7/account`
- เหตุใดเมนูจึงอยู่ใน layout: การวางไว้ใน `+layout.svelte` ช่วยให้ไม่ต้องเขียนซ้ำและแก้ได้จากที่เดียว
