# TRIANA spol. s r.o. × Agrico — Redesign Case Study & Interactive Prototype

Interaktívny webový prototyp a prípadová štúdia redizajnu pre **TRIANA spol. s r.o.** (`triana.solar`), výhradného zástupcu holandskej spoločnosti **Agrico B.V.** pre Slovenskú republiku.

Podrobný audit pôvodného webu, mapovanie štruktúry materského webu Agrico a návrh informačnej architektúry nájdete v [AUDIT_AND_ARCHITECTURE.md](./AUDIT_AND_ARCHITECTURE.md).

## Kľúčové súčasti prototypu

- **Agrico-inšpirovaný celoplošný video hero + 3-stĺpcová USP karta** (`src/components/Hero.tsx`) s lokálnym ambientným videom a fallback posterom.
- **Interaktívny katalóg odrôd bez reloadu** (`src/components/VarietyCatalog.tsx`) s 12 autentickými odrodami Agrico/Triana, filtrami pre segment, skorosť, varný typ (`A`, `AB`, `B`, `BC`, `C`), farbu šupky, líniu *Next Generation* a fulltextovým vyhľadávaním.
- **Výsuvný technický list odrody & porovnávacia matica** (`src/components/VarietyDrawer.tsx`, `src/components/CompareModal.tsx`) so stupnicou odolností (1–10), exportom špecifikácie a priamym predvyplnením dopytu.
- **Trhové segmenty, logistický most Emmeloord ↔ Čierny Brod a B2B/Sadivo 2027 formulár** (`src/components/MarketSegments.tsx`, `src/components/QualityAndLogistics.tsx`, `src/components/AgronomyAndAbout.tsx`, `src/components/ContactSection.tsx`) s prepínačom jazyka `SK / EN`.

## Lokálne spustenie

```bash
npm install
npm run dev
```

Produkčný build:

```bash
npm run build
```
