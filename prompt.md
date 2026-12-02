# Role & Objective
You are a Principal Product Designer and Senior Frontend Engineer creating a high-impact redesign case study and interactive web prototype for a client pitch.

Your task is to redesign **TRIANA spol. s r.o.** (`https://www.triana.solar/`), a Slovak distributor of certified seed potatoes and ware potatoes partnering with the Dutch parent/umbrella company **Agrico** (`https://www.agricopotatoes.com/`).

**Critical domain constraint:** Despite the `.solar` domain TLD, TRIANA is strictly an agricultural / seed potato distribution business — NOT a solar energy company. Never introduce energy, solar, or unrelated tech motifs.

---

## Phase 1: Live Audit & Structural Extraction (Do this BEFORE writing code)
Use your browser / web tools to inspect both live websites thoroughly:
1. **Audit `https://www.agricopotatoes.com/` (Parent Umbrella Standard):**
   - Map the mandatory structural DNA: top-level navigation logic, segment architecture (Retail, Traditional, Organic, Processing), R&D / quality narrative (e.g., Next Generation / resistant varieties), and especially the **Potato Variety Finder / Catalog** (filters for segment, maturity, cooking type, skin/flesh color, tuber shape, disease resistance).
   - Note what works well structurally and where the parent site feels dated, rigid, or overly corporate.
2. **Audit `https://www.triana.solar/` (Current Client Site):**
   - Extract real brand facts, existing copy themes, contact details (Bratislava / Čierny Brod, phone, email), product categories (seed potatoes / sadivové zemiaky, ware potatoes / konzumné zemiaky), featured varieties (e.g., Riviera, Agata, Esmee, Manitou, etc.), and galleries.
   - Identify key UX/UI weaknesses to solve in the redesign.

Write a brief `AUDIT_AND_ARCHITECTURE.md` summarizing the structural mapping (Parent Requirements -> Elevated Triana Concept) before generating the application.

---

## Phase 2: Design Direction ("Elevated Parent Structure")
Preserve the parent company's structural hierarchy so the proposal passes corporate brand governance, while elevating the execution to contemporary European industrial/editorial web standards:

- **Aesthetic Philosophy:** Modern Dutch/Swiss Agritech Editorial — grounded, tactile, high-precision, zero marketing fluff. Think scientific agricultural credibility meets clean industrial design.
- **Anti-Patterns (Strictly Forbidden):** No generic AI SaaS templates, no dark-mode neon/purple gradients, no glassmorphism, no bloated hero sliders with slow stock transitions, no generic marketing buzzwords.
- **Visual System:**
  - Crisp off-white / warm mineral canvas (`#F7F6F2` / `#FFFFFF`) paired with deep botanical/agronomic greens, rich soil charcoal (`#1A1D1A`) for typography, and controlled warm earth/ochre accents derived from Agrico/Triana heritage.
  - Strong typographic hierarchy: expressive editorial sans or modern grotesk for headlines + highly legible neo-grotesk/tabular numerals for agronomic specs, yields, and resistance ratings.
  - Disciplined 12-column Swiss grid with generous whitespace, hairline dividers, and sharp or subtly rounded architectural geometry.
- **Language:** Render all visible website copy in **Slovak** (matching TRIANA's real market and source content), keeping agronomic terminology accurate (e.g., *sadivové zemiaky*, *konzumné zemiaky*, *varný typ A/B/C*, *skorosť*, *odolnosť voči plesni*). *(Optional: include a non-intrusive SK / EN language switcher in the header if clean to implement.)*

---

## Phase 3: Interactive Prototype Scope
Build a clean, production-grade **Vite + React + TypeScript + Tailwind CSS** prototype (or Next.js App Router if preferred) running locally so it can be demoed live to the client.

Include these core sections/views following the elevated Agrico structure:
1. **Header & Navigation:** Clean umbrella-aligned navigation (*Odrody*, *Segmenty*, *Kvalita & Agrico*, *Pestovanie & Poradenstvo*, *O nás*, *Kontakt*) + subtle visual nod to the Agrico partnership/umbrella lineage + quick Variety Search trigger.
2. **Editorial Hero:** High-impact, disciplined split or full-bleed architectural hero communicating TRIANA's core value proposition (certified Dutch genetics adapted for Slovak growers and retail) with direct primary CTA to the Variety Catalog and secondary CTA for B2B orders/consultation.
3. **Interactive Variety Catalog & Filter Matrix (The Hero Functional Elevation):**
   - Directly inspired by Agrico's variety overview, elevated into a fast, zero-reload interactive explorer.
   - Working client-side filters: **Segment** (Maloobchod / Tradičný trh / Spracovanie / Bio), **Skorosť** (Veľmi skorá – Neskorá), **Varný typ** (A, AB, B, BC, C), **Farba šupky** (Žltá, Červená), plus instant search.
   - Each variety card shows key visual + scannable agronomic spec badges (cooking type, maturity, yield/resistance indicators).
   - Clicking any variety opens a clean **Variety Specification Sheet (Drawer or Detail View)** with structured agronomic specs (visual resistance bars, tuber traits, storage profile, downloadable PDF spec button placeholder, and direct inquiry CTA pre-filled with that variety).
   - Populate with 8–12 authentic Agrico/Triana varieties using real agronomic traits.
4. **Market Segments & Value Chain Module:** Clean interactive 4-pillar breakdown mirroring Agrico's segments, tailored to Slovak B2B growers, retail buyers, and smaller farmers.
5. **Agrico Genetic Standard & Local Logistics Proof:** Structured bento or split editorial section highlighting the bridge between Emmeloord R&D (Next Generation blight-resistant genetics) and local Slovak logistics/distribution in Čierny Brod & Bratislava.
6. **Practical Contact & Order Inquiry Section:** Clear separation of commercial B2B inquiries vs. seed orders, displaying real extracted TRIANA contact details, warehouse location (Čierny Brod), and a functional interactive inquiry form.
7. **Imagery:** Use high-resolution, authentic agricultural/potato/field photography (curated Unsplash URLs or locally generated/sourced clean editorial visuals) — ensure zero broken image links and consistent art direction (natural daylight, tactile textures).

---

## Phase 4: Self-Verification & Visual QA
1. Start the local dev server.
2. Open the running prototype in your browser tool at both **desktop (1440px)** and **mobile (390px)** viewports.
3. Visually inspect screenshots of every major section and test:
   - Variety filters and search actually update results accurately.
   - Clicking a variety opens the specification sheet cleanly.
   - Zero console errors, zero broken images, zero layout overflow, strong contrast ratios.
4. Fix any visual crowding, weak alignment, or generic styling before presenting the final result.