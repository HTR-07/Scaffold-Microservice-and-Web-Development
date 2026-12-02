 ค่าที่ส่งใน query          HTTP status ที่คาด            ผลตอบกลับที่คาด            เหตุผล
 --------------------------------------------------------------------------------------
available = yes                 422                     error code              yes ไม่ใช่ค่าที่ API
                                                    VALIDATION_ERROR            ยอมรับ

available = no                  422                     error code              no ไม่ใช่ค่าที่ API
                                                    VALIDATION_ERROR            ยอมรับ

available = true                200                     OK --- Success          true เป็น API
                                                                                ยอมรับ

available = false               200                     OK --- Success          false เป็น API
                                                                                ยอมรับ

available =                     422                     error code              ส่งค่าเป็นช่องว่าง
                                                    VALIDATION_ERROR