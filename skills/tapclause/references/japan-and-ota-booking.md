---
title: Japan Travel, Transit IC Top-Ups & OTA Booking Traps
summary: Structural credit-card rules for Hong Kong travellers spending in Japan or booking via overseas OTAs (Agoda, Booking.com, Trip.com, Klook) — Apple Pay Suica/PASMO/ICOCA classification, PayPay/QR rails, tax-free refunds, and OTA HKD CBF traps.
keywords: [日本簽賬, 日本旅行, Suica, PASMO, ICOCA, Apple Pay Suica, PayPay, 八達通 PayPay, Octopus PayPay, AlipayHK PayPay, 日本退稅, OTA, Agoda, Booking.com, Trip.com, Klook, Expedia, 酒店預訂, 機票, CBF, DCC, JPY, non_hkd, hkd_outside_hk]
related_term_kinds: [settlement, fx_fee, channel, mcc, geo, exclusion]
last_reviewed_at: 2026-12-13
---

# Japan Travel, Transit IC Top-Ups & OTA Booking Traps

Japan trips and online travel bookings (OTAs) combine three separate traps for Hong Kong credit cards: **billing currency** (`JPY` vs `HKD`), **channel classification** (physical POS vs online vs transit wallet top-up), and **acquirer location** (Hong Kong vs overseas).

## Japan-specific payment rails (日本消費常見路徑)

| Spend type | Typical billing & rail | Common issuer classification trap |
|---|---|---|
| **In-store physical card / Apple Pay tap (實體店碌卡／拍卡)** | **JPY** (`non_hkd`), physical POS | Decline DCC (never pick HKD at the terminal). Merchant MCC passes through cleanly. |
| **Apple Pay Suica / PASMO / ICOCA top-up (手機交通卡增值)** | **JPY** (`non_hkd`), in-app Apple Pay / transit reload | **Not physical overseas POS.** Issuers vary widely: some count it as `online` or `non_hkd` / `japan` spend, while others classify it as a transit/e-wallet reload and exclude it from online or bonus rates. Always check `channel` and `exclusion` terms. |
| **PayPay / Japanese QR merchants (日本二維碼付款)** | Foreign Visa/Mastercard generally cannot bind directly to PayPay; HK users typically pay via **AlipayHK** or the **Octopus App** (Octopus Wallet / Mobile Octopus) | Both convert JPY to **HKD** inside the HK wallet. AlipayHK charges your card as a `local_hkd` e-wallet transaction, while Octopus App draws from Octopus balance (so any card rebate comes only from upstream AAVS / Octopus top-up) — neither counts as `non_hkd` Japan spend. |
| **Tax-free refund to card (退稅退款)** | Credited back in **JPY** | Triggers rebate clawback on the refunded portion and exposes the refund to two-way FX spread (plus non-refundable FX fees on some cards). |

## Overseas OTAs & travel booking platforms (Agoda / Booking.com / Trip.com / Klook)

Booking flights, hotels, or rail passes through international OTAs is one of the most common sources of unexpected fees for Hong Kong cardholders:

1. **Paying in HKD on an overseas OTA (`hkd_outside_hk` / CBF trap):** Many OTAs default to displaying and billing in HKD while settling through an overseas merchant acquirer. On Visa and Mastercard, this typically triggers a **Cross-Border Fee (CBF, commonly ~1%)** while **failing** `non_hkd` overseas bonus rates (`settlement_unmet`).
2. **"Pay now" (prepaid to OTA) vs "Pay at property" (酒店現付):**
   - **Prepaid to OTA:** Billed online by the OTA (usually travel-agency MCC; check whether it settles in HKD outside HK or in foreign currency).
   - **Pay at property:** Charged in local currency (`JPY`, `EUR`, etc.) at the hotel's physical terminal (hotel MCC, `non_hkd` physical spend — decline DCC).
3. **Online spend vs travel/hotel MCC:** Some Hong Kong cards give bonus rates on `online` spend (including foreign-currency online spend), while others restrict `hotel` or `travel` rates to specific MCCs or direct airline/hotel bookings rather than third-party OTAs.
4. **Deferred billing & posting lag:** "Book now, pay later" OTA reservations charge days or weeks later — meaning the **posting date** can land in a different calendar month or after a promo's `effective_to` window.

## Caller checklist

1. Distinguish **physical Japan POS (`JPY`, `non_hkd`)**, **Apple Pay Suica/PASMO/ICOCA (`JPY`, in-app transit reload)**, and **PayPay QR via AlipayHK or Octopus App (`local_hkd` wallet / Octopus balance)** — never treat them as the same rail.
2. For OTA bookings (Agoda, Booking.com, Trip.com, Klook, Expedia), ask **which currency the checkout charges** and **whether it is prepaid online or paid at the property**.
3. Pass `currency: "HKD"` + `merchant_outside_hk: true` to `score_candidates` for HKD-billed overseas OTAs, or `currency: "JPY"` (with `amount` + `assumptions.hkd_per_foreign_unit`) for JPY billing.
4. Inspect `failed_terms` (`settlement_unmet`) and read `get_term` on every `fx_fee`, `channel`, `mcc`, `geo`, and `exclusion` entry before comparing net return.
