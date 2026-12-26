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

## Action 2 — ผลการตรวจ
| กรณีที่ตรวจ | ผลที่คาด | ผลที่ตรวจจริง | สถานะ |
| --- | --- | --- | --- |
| หน้า /week7 | แสดงรายการและเมนู | แสดงเมนูร่วมจาก +layout.svelte, หัวข้อ ทรัพยากรตัวอย่าง, รายการจาก mock (รวม USB-C Adapter) และปุ่มทดลองเข้าสู่ระบบ/ออกจากระบบ  | ผ่าน |
| ข้อมูลว่าง | แสดงข้อความไม่มีรายการ | เมื่อ route /week7/resources.json ตอบกลับ [] หน้าแสดง ไม่พบ resources ใน mock | ผ่าน |
| ข้อมูลผิดรูปแบบ | แสดงข้อความผิดพลาด | เมื่อ JSON ผิด shape (isActive: "yes") หน้าแสดง ข้อมูลตัวอย่างไม่ตรงรูปแบบ (role="alert") และไม่แสดง Broken | ผ่าน |
| เปิดหน้าบัญชีโดยตรง | แสดงหน้าบัญชีตัวอย่าง | เปิด /week7/account ได้ตรง ๆ แสดง heading หน้า account preview และข้อความ ไม่มี authorization check | ผ่าน |

อธิบาย load, การตรวจข้อมูล และข้อจำกัด demo:  load ใน web/src/routes/week7/+page.ts ใช้ fetch('/week7/resources.json') ภายใต้ try/catch เพื่อแยกสถานะ http-error (เมื่อ !response.ok), network-error (เมื่อ fetch ล้มเหลว/ถูก abort), invalid-data (เมื่อตรวจด้วย isResourceList(payload) จาก ../../lib/week7/resource ไม่ผ่าน), empty (เมื่อ array ว่าง) และ ready (เมื่อข้อมูลครบตาม Resource[]) ส่วนการกดเข้าสู่ระบบ/ออกจากระบบในหน้าเป็นเพียง state mock บน UI (demoSignedIn) และ /week7/account ไม่มี guard หรือ session check จึงไม่ได้ป้องกันข้อมูลหรือสิทธิ์ใน API จริง

## Action 3 — ผลการทดสอบ
- วันที่ตรวจ: 12/26/2569
- คำสั่ง: bun run test:e2e
- ผลที่คาด: ทั้ง 7 เคสใน e2e/week7-routing-load.spec.ts ผ่านทั้งหมด
- ผลจริง: 7 passed (2.7s)
- คำตอบเรื่องการเปิด account โดยตรง: เปิด /week7/account ได้โดยตรงโดยไม่ถูกบล็อกหรือ redirect เพราะเป็นหน้าตัวอย่างที่ไม่มีการตรวจสอบสิทธิ์ (authorization/session check) และไม่ได้ผูกกับ Microservice API จริง



