# 01 — Business process (As-Is / To-Be)

devtools-uptime-monitor-web คือบอร์ด uptime ตัวอย่างที่ทำงานฝั่ง browser: endpoint 2 แถว (up 1, down 1) พร้อมค่า uptime ต่อช่วงเวลา ไม่มีการเช็ก endpoint จริง ผู้ใช้คือผู้เยี่ยมชม portfolio และ `/api/mcp` ให้ agent อ่านข้อมูลตัวอย่างเดียวกัน

Last reviewed: 2026-11-28 · commit `89ddd8e`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart LR
  OWNER["owner แก้ lib/uptime.ts (ข้อมูลตัวอย่าง)"] --> MAIN["push main"]
  MAIN --> CI["GitHub Actions CI (แยกเส้นทาง)"]
  MAIN --> DEPLOY["Vercel Git deploy ตอน push (PRODUCT.md: เชื่อมแล้ว) ไม่รอ CI [ต้องยืนยัน: ไม่มี gate ใน repo]"]
  VISITOR["ผู้เยี่ยมชม"] --> PAGE["/ : client component, render แรกคำนวณช่วง 7d ทันที"]
  PAGE --> DATA[("RANGES + endpoint log ใน lib/uptime.ts (SAMPLE, ไม่ probe)")]
  PAGE --> SWITCH["สลับ range 24h / 7d / 30d"]
  SWITCH --> DATA
  DATA --> BOARD["Targets / Up / Down นับจากแถว endpoint, เฉลี่ย uptime ตาม range"]
  AGENT["MCP client"] --> MCP["POST /api/mcp : method tools/list, tools/call; tool (params.name) = list_endpoints, get_summary"]
  MCP --> DATA
  MCP -->|"range ไม่รู้จัก, tool/method ไม่รู้จัก"| ERR["JSON-RPC error 400"]
  MCP -->|"JSON เสีย"| PERR["Parse error 400"]
  PAGE -->|"error ฝั่ง browser"| SENTRY["Sentry ถ้ามี DSN: ตัด request/user/breadcrumbs/extra ก่อนส่ง (errors only)"]
  SRV["error ฝั่ง server (onRequestError)"] --> SENTRY
  VISITOR --> MORE["/more-projects : redirect ถาวรไป bookchaowalit.com"]
```

Sources: `lib/uptime.ts`, `app/page.tsx`, `components/endpoint-list.tsx`, `app/api/mcp/route.ts`, `lib/sentry.ts`, `next.config.ts`, `PRODUCT.md`

หมายเหตุจากโค้ด: ไม่มีการ probe endpoint ที่แสดงบนบอร์ด (ข้อยกเว้น: รายงาน error ไป Sentry เมื่อมี DSN); สถานะ Vercel ตรวจจากโค้ดไม่ได้ [ต้องยืนยัน]

## To-Be (ไม่มี)

ไม่มี To-Be ที่เขียนไว้ (`PRODUCT.md` ระบุว่าไม่มี health check, alert หรือประวัติ)

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | ไม่มี To-Be ที่เขียนไว้ (ตอนนี้เป็นบอร์ดข้อมูลตัวอย่าง) → owner กำหนดว่าจะคงเป็น demo หรือทำ monitoring จริง | decide | owner | `PRODUCT.md` §What does not work |
