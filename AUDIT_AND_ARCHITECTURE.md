# Audit & Information Architecture: TRIANA spol. s r.o. × Agrico Redesign

## 1. Parent Umbrella Standard Audit (`https://www.agricopotatoes.com/`)

### Mandatory Structural DNA (Preserved for Brand Governance)
- **Top-Level Navigation Logic:** `Seed potatoes`, `Our varieties` (`/overview`), `About Agrico`, `Locations`, `Why Agrico` / `Quality`, `Research`, `News`, `Contact`, plus language selector and global search.
- **Market Segment Architecture:**
  1. **Retail** — washed, uniform table potatoes for supermarket chains and packed fresh retail.
  2. **Traditional** — high-yielding, adaptable varieties for conventional growers, fresh markets, and regional wholesalers.
  3. **Organic (`BioSelect`)** — robust varieties bred for low-input and organic cultivation.
  4. **Processing (`Fries / Crisps / Starch`)** — high dry-matter, high underwater-weight varieties with stable frying color.
- **R&D & Quality Narrative:**
  - **Next Generation** program: natural genetic shielding (*Phytophthora infestans* resistance in foliage and tubers, multiple resistance genes).
  - **Agrico Quality Center & Agrico Research (Emmeloord, NL):** 20,000–25,000 annual quality samples, QR-tracked test crops, 3D laser sizing, climate-controlled germination, underwater weight and frying tests.
- **Potato Variety Finder & 49-Field Spec Sheet:**
  - Studio photography on neutral backdrop showing **whole tubers + clean cross-section** (skin vs. flesh color).
  - Standardized qualitative + 1–10 numerical ratings across **Plant & tuber characteristics**, **Sensitivity & quality** (dry matter %, underwater weight, bruising, metribuzin, cooking type `A / AB / B / BC / C`), and **Resistances** (late blight foliage/tuber, Virus Yn/Yntn, common scab, Wart disease F1, Golden nematode Ro 1/4).
  - Instant cultivation recommendation / datasheet download and direct inquiry link.

### Weaknesses Identified on Parent Site to Elevate
- **Cookie-gated hero failure:** Homepage hero `<video>` has `poster=""` gated by `data-cookieconsent="marketing"`, rendering white hero headlines over a blank white background when declined or slow.
- **Rigid corporate pacing:** Repetitive 50/50 text-image brochure blocks with drop-shadowed photos.
- **Filter taxonomy friction:** Inconsistent casing (`maincrop`, `red`, `firm`), duplicate shape tags (`long oval` vs `oval long`), missing side-by-side comparison, and `<main>` left empty by the async finder injection.

---

## 2. Client Site Audit (`https://www.triana.solar/`)

### Verified Brand Facts & Commercial Scope
- **Legal Entity:** `TRIANA spol. s r.o.` — Exclusive representative of **Agrico B.V.** (Emmeloord, Netherlands) for the Slovak Republic (*Výhradný zástupca spoločnosti AGRICO pre Slovenskú republiku*).
- **Domain Context:** Despite the `.solar` TLD, TRIANA is strictly an agricultural seed & ware potato distributor. No energy/solar motifs are permitted.
- **HQ & Billing Address:** `Bartókova 6, 811 02 Bratislava` | **IČO:** `31386792` | **IČ DPH:** `SK2020311436` *(note: outdated `Blumentálska 26` and `www.triana.sk` on legacy flyers are retired)*.
- **Warehouse / Pickup Branch:** `Čierny Brod 450, 925 08, okr. Galanta` (GPS `48.145198, 17.654768`) — Seed pickup strictly by prior phone appointment.
- **Key Contacts:**
  - `Bc. Viliam Bezák ml.` (Riaditeľ) — `+421 903 777 342` · `bezak.jr@triana.sk`
  - `Ing. Veronika Bezáková` (Obchodný referent) — `+421 903 715 342` · `objednavky@triana.sk` / `info@triana.sk`
- **Commercial Portfolio:**
  - **Certified Seed Potatoes (Sezóna 2027):** 30+ Agrico varieties across commercial packs (`25 kg`, `1 250 kg` BigBag) and distributor/gardener packs (`1,0 kg` cup ~60 tubers, `3,0 kg` bucket ~180 tubers in `28/35 mm` treated with **Maxim 100 FS** / fludioxonil against *Rhizoctonia solani*, plus `2 kg`, `2,5 kg`, `5 kg`, `10 kg`).
  - **Ware Potatoes (*Konzumné zemiaky*):** Year-round wholesale supply of Slovak-grown table potatoes.
  - **Local Field Proof:** Slovak grower trials & field days (2019–2025 across Lehnice, Nitra, Senec, Dunajská Streda, Veľký Biel; verified yields up to `55 t/ha` on *Evolution* in 2025).

### Critical UX/UI Weaknesses Solved in Redesign
1. **Broken Desktop Navigation:** Top navigation is hidden inside a hamburger menu even at `1440px` desktop, with leftover Webnode slugs (`/dva-stlpce/`, `/popis-odrod/`) and mixed years (`2026` menu vs `2027` copy vs `2018` footer).
2. **Sticky Header Contrast Bug:** Scrolling turns the header dark gray while the logo stays black text (`"Say potato, say"`), causing near-zero legibility and overlapping page headings.
3. **Fragmented Variety Data:** 6 featured varieties exist only inside static JPEGs, *Babylon* appears as unindexed WhatsApp screenshots, and zero search, filtering, or comparison exists.
4. **Zero Conversion Architecture:** No `tel:` or `mailto:` links anywhere; no online order/B2B inquiry form; raw PDFs on external CDN tabs; non-clickable stock icon graphics.
5. **Semantic & Accessibility Failures:** 5 `<h1>` tags on the homepage, empty `alt=""` on all images, and 281 unpaginated photos in a single gallery page.

---

## 3. Structural Mapping: Parent Requirements → Elevated Triana Concept

| Parent Requirement (Agrico) | Current Triana Gap | Elevated Triana Architecture (Dutch/Swiss Agritech Editorial) |
|---|---|---|
| **Umbrella Navigation & Brand Lineage** | Hamburger-only desktop menu; missing Triana identity in navbar | Full horizontal Swiss navbar (`Odrody`, `Segmenty`, `Kvalita & Agrico`, `Pestovanie & Poradenstvo`, `O nás`, `Kontakt`), custom geometric furrow mark + `× AGRICO` heritage pill, `SK / EN` switcher, instant Variety Search trigger |
| **Authoritative Hero** | Cookie-broken video on Agrico; low-contrast white text on Triana | Disciplined 12-column split architectural hero on mineral `#F7F6F2` canvas, tabular KPI strip (`30+` odrôd, `25+` rokov, `1–1 250 kg`, `Čierny Brod`), single semantic `<h1>` |
| **Potato Variety Finder & 49-Field Sheet** | Static text + JPEG flyers + WhatsApp screenshots | Zero-reload interactive Variety Catalog (`12` authentic varieties) with Segment, Skorosť, Varný typ (`A–C`), Farba šupky, `Next Generation` filter, instant search, sort, **Slide-Over Technical Spec Sheet** (1–10 resistance bars, storage/fertilizer specs, printable datasheet, pre-filled inquiry CTA), and **2–3 Variety Side-by-Side Comparison Modal** |
| **4 Market Segments** | Scattered across `/popis-odrod/`, `/male-balenia/`, and homepage blurb | Interactive 4-pillar switcher (*Maloobchod*, *Tradičný trh & Farmári*, *Spracovanie*, *Bio & Next Generation*) with pack sizes and one-click catalog filtering |
| **Agrico R&D & Quality Chain** | Unstructured mentions of Agrico certification | Editorial bento bridging **Emmeloord R&D** (*Next Generation* + *Agrico Quality Center*) and **Čierny Brod Logistics** + 5-step quality chain |
| **Practical Agronomy & Field Proof** | Maxim 100 FS buried on distributor page; 281 raw gallery photos | Structured agronomy cards (*Maxim 100 FS*, `5–7 °C` storage & spacing, Metribuzin guidance) + Slovak field trial milestones & year-round ware potato wholesale |
| **B2B Orders & Contacts** | Plain-text numbers, conflicting addresses, no form | Split B2B/Seed Order 2027 inquiry form (pre-filled from any variety), verified contacts with `tel:`/`mailto:`, Čierny Brod pickup-by-phone callout, and Bratislava HQ (`Bartókova 6`, `IČO 31386792`) |
