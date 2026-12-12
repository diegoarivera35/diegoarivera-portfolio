# Cyber Portfolio Architect — Design & Content Specification

## 1. Visual Identity & Design Tokens
- **Archetype:** Minimalist Dark-Mode Security Operations & Product Engineering ("Precision Telemetry meets Industrial Design").
- **Color Palette (Strict):**
  - Primary Canvas: `#090D16` (Deep Obsidian)
  - Elevated Cards & Panels: `#111827` with `1px solid #1F2937` hairline borders
  - Subtle Hover Surface: `#162032` with `hover:border-emerald-500/50`
  - Primary Signal Accent: `#10B981` (Emerald — active detections, verified certifications)
  - Secondary Telemetry Accent: `#38BDF8` (Cyan — MITRE ATT&CK tags, event IDs, technical metadata)
  - Primary Text: `#F9FAFB` | Muted Text: `#9CA3AF`
- **Typography:**
  - Headings & UI: `Inter` or `Plus Jakarta Sans`
  - Code, SPL Queries, Event IDs, IPs & Badges: `JetBrains Mono`
- **Anti-Slop Rules:**
  - No neon purple gradients, generic stock illustrations, 3D blobs, or legacy Bootstrap cards.
  - Keep surfaces crisp, structured, and high-contrast.

## 2. Full Bilingual Support (`EN` / `ES`)
- Do NOT include any French text or French resume buttons.
- Implement a persistent top-right language toggle (`EN | ES`) backed by React Context (`src/context/LanguageContext.tsx`) and a typed translation dictionary (`src/data/translations.ts`).
- Every section header, hero subtitle, interactive console label, project case study, experience bullet, certification badge, and resume download button must switch seamlessly between English and Spanish.

## 3. Required Sections & Content

### A. Sticky Top Navigation
- Left: `DIEGO RIVERA` with an emerald status dot.
- Center Links: `Detection Lab`, `Projects`, `Tech Stack`, `Credentials`, `Contact`.
- Right: GitHub icon (`https://github.com/diegoarivera35`), LinkedIn icon, and the `EN | ES` pill toggle.

### B. Split Hero Section + Interactive Splunk SPL Console
- **Left Column:**
  - Status Pill: `SOC Analyst • Detection Engineering • AWS Cloud Security`
  - Headline (`H1`): `Diego Alexander Rivera Acosta`
  - Positioning Subtitle: Bridges **Industrial Design & Full-Stack Web Development** with **Cybersecurity Operations, SIEM Detection Engineering, and AWS Cloud Security**.
  - Primary CTA: `Explore Detection Lab` (scrolls to flagship case study)
  - Secondary CTA: `Download Resume` (`Resume (EN)` and `Currículum (ES)`)
- **Right Column (Interactive Threat Detection Console):**
  - Styled like a dark Splunk Search/Report terminal window with 3 clickable tabs:
    1. `T1558.003 • Kerberoasting` (`EventCode=4769`, `RC4-HMAC 0x17`, target `svc_sql` on `DC01`)
    2. `T1110.003 • SMB Spray` (`EventCode=4625`, `Logon_Type=3`, `bin _time span=5m`, `unique_accounts >= 3`)
    3. `T1059.001 • Encoded PS` (`EventCode=4104`, Script Block deobfuscation on `WKSTN01`)
  - Switching tabs updates the displayed SPL query, MITRE tactic, data source, and simulated alert output with a "Copy SPL" button.

### C. Featured Engineering & Security Projects
1. **Tier 1 Flagship Case Study (Full-Width Card): Active Directory & Splunk SIEM Detection Engineering Lab**
   - Repo Link: `https://github.com/diegoarivera35/ad-splunk-detection-lab`
   - Architecture Strip: `DC01 (Windows Server 2022)` • `WKSTN01 (Windows 11)` • `Kali Linux (192.168.1.30)` • `Splunk Enterprise (index=main)`
   - Key Highlights: Ingested 20,000+ events via Universal Forwarders, Sysmon XML, and PowerShell Script Block Logging; resolved Windows Server 2022 `EventCode=4625` audit blind spots via `auditpol`; authored 3 MITRE-mapped SPL reports.
   - Interactive Screenshot Gallery (with modal lightbox zoom) loading all 9 local images from `/projects/splunk-lab/`:
     - `01-wkstn01-health.jpg`
     - `02-splunk-ingestion.png`
     - `03-inputs-conf.png`
     - `04-kerberoasting-kali.jpg`
     - `05-splunk-kerberoasting-report.png`
     - `06-password-spray-kali.png`
     - `07-splunk-password-spray-report.png`
     - `08-encoded-powershell-wkstn01.png`
     - `09-splunk-encoded-powershell-report.png`
2. **Tier 2 Full-Stack & Healthcare Security Builds (2-Column Grid):**
   - **Roma V GastroPed (Clinical Pediatric Gastroenterology PWA):** Bilingual (`ES`/`EN`) mobile-first progressive web app built with React, Vite, Tailwind CSS, and Vercel featuring interactive Rome V diagnostic criteria, clinical vs. research mode toggle, and demo PIN access gate.
   - **MANA POCT Healthcare Platform:** Capstone project implementing HL7 FHIR integration, Python FastAPI backend, PostgreSQL database, and secure API testing for a Canadian point-of-care testing platform.

### D. Categorized Technical Matrix (4 Cards)
1. **SIEM & Detection Engineering:** Splunk Enterprise (SPL), Splunk Universal Forwarder, Sysmon, Windows Event Logs (`4625`, `4769`, `4104`), Advanced Audit Policy (`auditpol`), MITRE ATT&CK
2. **Defensive & Offensive Security:** Active Directory, Wireshark, FlareVM, Kali Linux, Impacket, NetExec (`nxc`)
3. **Cloud & Infrastructure:** AWS (App Deployment & Cloud Security — *AWS Certifications in Progress*), Linux, Docker, Git, Vercel
4. **Full-Stack Development:** React, TypeScript, Tailwind CSS, Python, FastAPI, PostgreSQL, Node.js, JavaScript

### E. Verified Credentials, Experience & Education
- **Certifications (Badge Grid):**
  - `CompTIA CySA+ (CS0-003)` — *Earned September 2026* (Emerald Verified Badge)
  - `CompTIA Security+ (SY0-701)` — *Earned July 2026* (Emerald Verified Badge)
  - `AWS Cloud Security Track` — *In Progress (2026–2027)* (Cyan Active Badge — applying cloud security principles atop prior AWS app deployment experience)
- **Experience & Education Timeline:**
  - `Financial Services Analyst` — Tata Consultancy Services (TCS) Canada Inc., Toronto (2026) — Enterprise identity/access operations across Active Directory, Citrix, Zscaler, and Ivanti.
  - `Cybersecurity Capstone Intern` — Virtual POCT, Toronto (2025) — HL7 FHIR integration and API security validation.
  - `Cyber Security Operations (Postgraduate)` — York University, Toronto (2025)
  - `Web Development (Postgraduate)` — Humber College, Toronto (2024)
  - `B.S. in Industrial Design` — Los Andes University, Bogotá (2004–2009)

### F. Contact & Footer
- Base Location: `Toronto, ON, Canada`
- Email: `diegoarivera35@gmail.com` (with one-click copy button)
- Phone: `+1 (437) 553-4536`
- GitHub: `https://github.com/diegoarivera35`
- Footer: `© 2026 Diego Alexander Rivera Acosta`
