---
title: "Hong Kong Everyday MCC Grey Areas: Food Delivery, Hotel Dining, Supermarkets & Big-Ticket Retail"
summary: Common Hong Kong Merchant Category Code (MCC) traps across food delivery apps (KeeTa, Foodpanda), hotel restaurants, bakeries and fast food, department-store supermarkets (SOGO, YATA, AEON), online supermarkets (HKTVmall, PNS), and Apple Store / big-ticket purchases.
keywords: [MCC, 商戶類別碼, 外賣, KeeTa, Foodpanda, 餐飲, 酒店餐廳, 餅店, 快餐, 超市, 超級市場, 網購超市, HKTVmall, PNS, 百佳, 惠康, 百貨公司, SOGO, 一田, AEON, Apple Store, 網上簽賬, 預授權, dining, supermarket, food delivery, online spend]
related_term_kinds: [mcc, channel, exclusion, merchant_list, settlement]
last_reviewed_at: 2026-12-13
---

# Hong Kong Everyday MCC Grey Areas: Food Delivery, Hotel Dining, Supermarkets & Big-Ticket Retail

In Hong Kong, what a merchant looks like to a shopper often differs from the **Merchant Category Code (`mcc`)** and **acquirer descriptor** seen by the issuing bank. Two everyday purchases that feel identical can land in different bonus categories — or fall out of a bonus tier completely.

## Everyday HK MCC grey areas (香港日常消費 MCC 灰區一覽)

| Everyday spend | Typical MCC / rail behaviour | Common classification trap |
|---|---|---|
| **Food delivery apps (外賣平台：KeeTa / Foodpanda)** | Online card-not-present; may code as dining, fast food, or delivery/online service | Issuers split on whether food delivery counts as `online`, `dining`, or neither; routing checkout through an e-wallet (e.g. AlipayHK) overrides the merchant MCC, and some platforms settle outside HK (`hkd_outside_hk` CBF risk) |
| **Hotel dining, banquets, bakeries & fast food (酒店餐廳、宴會、餅店、快餐、酒吧)** | Hotel restaurants often settle under **hotel/lodging MCC**; bakeries, cafes, and fast food use distinct food-service MCCs | Many HK `dining` bonus rates explicitly exclude restaurants located inside hotels, banquet/catering bills, bakeries, fast-food outlets, or private clubs |
| **Department-store supermarkets (百貨公司內設超市：SOGO／一田／AEON／APITA)** | Terminal often settles under the parent **department-store MCC** rather than supermarket MCC | A `supermarket` bonus rate can miss when the terminal codes as a department store, while a `department_store` or named `merchant_list` offer may apply instead |
| **Online supermarkets & marketplaces (網購超市：HKTVmall／PNS 網購／惠康網店)** | Online card-not-present; codes as supermarket, general retail, or online marketplace depending on acquirer | Issuers vary on whether online grocers earn the `online` rate, the `supermarket` rate, or neither (when `supermarket` requires physical POS or `online` excludes supermarkets) |
| **Apple Store & big-ticket retail (Apple 官網／實體店、電器連鎖店)** | Physical POS vs online store vs merchant instalment | Buying online vs in-store changes `online` vs physical eligibility; pre-order pre-authorisations only post when shipped (affecting monthly caps and promo windows), and merchant instalments often void rebates |

## Why receipt name ≠ acquirer MCC (`merchant_list` vs `mcc`)

- **Named-merchant whitelists (`merchant_list`):** Some Hong Kong cards grant bonus rates via an explicit merchant whitelist rather than pure MCC. Passing `merchant` to `score_candidates` clears a confirmed whitelist hit, while a miss stays in `unknown_exclusions` because acquirer names vary.
- **Sub-tenants & mall/hotel terminals (商場美食廣場／百貨專櫃／酒店食肆):** A restaurant or counter operating inside a hotel, club, or department store may use the landlord's POS terminal and inherit the landlord's MCC instead of its own category.
- **E-wallets layered on top of grey-area merchants:** Paying KeeTa, Foodpanda, or HKTVmall via AlipayHK or WeChat Pay HK replaces the merchant's MCC with an e-wallet rail, which can disqualify both `online` and `dining`/`supermarket` bonus rates.

## Caller checklist

1. Ask **where and how** the spend will be paid — standalone restaurant vs inside a hotel, physical supermarket vs department-store supermarket vs online grocer, and direct card vs e-wallet.
2. Pass `merchant` to `score_candidates` whenever the user names a store or platform so `merchant_list` terms can be evaluated.
3. Read `get_term` on every `mcc`, `channel`, `exclusion`, `merchant_list`, and `settlement` entry in `unknown_exclusions` — especially dining exclusions (hotel/bakery/fast food) and online-vs-supermarket overlap.
4. When the terminal's MCC cannot be confirmed from D1 terms alone, flag the grey-area risk explicitly alongside the quoted rebate.
