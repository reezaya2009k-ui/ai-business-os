<div align="center">

<img src="./assets/banner.svg" width="100%" alt="AI BUSINESS OS — Radical simplicity over a real accounting engine" />

# 💼 AI BUSINESS OS

**Radical simplicity over a real accounting engine**

![JavaScript](https://img.shields.io/badge/JavaScript-App-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white)
![Offline](https://img.shields.io/badge/Offline-First-2ea44f?style=for-the-badge)
![Persian](https://img.shields.io/badge/Persian-RTL-00b4d8?style=for-the-badge)
![Accounting](https://img.shields.io/badge/Accounting-Double-Entry-0369a1?style=for-the-badge)

**[Features](#features)** · **[Architecture](#architecture)** · **[Quick Start](#quick-start)** · **[Roadmap](#roadmap)** · **[Ecosystem](#ecosystem)**

</div>

---

> نرم‌افزار حسابداری و مدیریت کسب‌وکار فارسی با سادگی مطلق؛ فروش، خرید، انبار، مشتری، بانک، حقوق، گزارش و دستیار فارسی — با موتور حسابداری دوبل واقعی در پشت صحنه.

<a id="features"></a>

## ✨ Features

| | |
|---|---|
| 🏠 Calm home screen | The six numbers that matter today, nothing else |
| 🧾 Sales & purchases | Invoices, discounts, returns — inventory and ledger update together |
| 📦 Inventory | Multi-warehouse stock, low-stock alerts, expiry tracking |
| 👥 Customers & suppliers | Credit limits, due-date warnings, statements |
| 🏦 Bank & payroll | Cheques, installments, payslips and cash-flow forecast |
| 🤖 Persian assistant | Answers from your real documents, with the source entry |

<a id="architecture"></a>

## 🏗️ Architecture

```mermaid
flowchart LR
    S[Sale / Purchase] --> I[Inventory]
    S --> C[Customer Account]
    S --> B[Cash / Bank]
    S --> L[Double-Entry Ledger]
    L --> R[Reports & Assistant]
```

<a id="quick-start"></a>

## 🚀 Quick Start

```bash
git clone https://github.com/reezaya2009k-ui/ai-business-os.git
cd ai-business-os
# open index.html — data stays on your device
```

Offline-first with JSON backup and restore. External services such as tax portals, banking APIs and SMS require official access and are never faked.

<a id="roadmap"></a>

## 🗺️ Roadmap

- [ ] Optional cloud sync with end-to-end encryption
- [ ] Barcode scanner and receipt printing
- [ ] Multi-branch consolidated reporting
- [ ] Official e-invoicing connector when API access is available

<a id="ecosystem"></a>

---

<div align="center">

### Part of one connected ecosystem

[PERSIAN NEXUS AI](https://github.com/reezaya2009k-ui/persian-nexus-ai) ·
[Fighter Empire](https://github.com/reezaya2009k-ui/fighter-empire) ·
[GLOBAL DOMINION](https://github.com/reezaya2009k-ui/global-dominion-rise-of-nations) ·
[CS & AI Platform](https://github.com/reezaya2009k-ui/cs-ai-learning-platform) ·
[AI BUSINESS OS](https://github.com/reezaya2009k-ui/ai-business-os) ·
[Neon Fighter](https://github.com/reezaya2009k-ui/neon-fighter) ·
[Counter: Desert Ops](https://github.com/reezaya2009k-ui/counter-desert-ops)

**Built by Mohammad Javad** · [Stay connected on Telegram: @Mmd_9946](https://t.me/Mmd_9946)

<sub>Real over decorative — working systems, clean interfaces, honest limits.</sub>

</div>

## Protocol constants

Protocol metadata lives in `src/constants.js` and is mirrored inline in the
standalone `index.html` for offline use. The page exposes the frozen
`window.AI_BUSINESS_OS_CONSTANTS` object and protocol data attributes for save
compatibility checks and diagnostics. `PROTOCOL_UPGRADE_FREQUENCY = 7200`
documents a two-hour review cadence, not an automatic upgrade.
