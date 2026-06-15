# Globální pravidla vývoje (Coding Rules)

Tento dokument definuje globální pravidla a architektonické standardy pro projekt `i-rozhovory.cz`. Tato pravidla musí být striktně dodržována při jakýchkoli dalších úpravách kódu.

---

## 1. Maximální velikost souborů (Max Line Count Rule)
*   **Striktní limit**: Žádný standardní zdrojový soubor s kódem (JavaScript, React JSX, CSS) nesmí překročit **300 řádků** (u výjimečně komplexních administračních panelů max. **500 řádků**).
*   **Postup při překročení**: Jakmile soubor dosáhne tohoto limitu, musí být rozdělen:
    *   U React komponent: Vyčlenit logické části, pomocné funkce, custom hooky nebo podkomponenty do nových souborů.
    *   U CSS stylů: Vyčlenit styly do souborů v `src/styles/` a importovat je pomocí `@import` v `src/index.css`.
*   **Důvod**: Menší soubory jsou snadno čitelné, bezpečně se upravují a minimalizuje se riziko nechtěného rozbití jiné části aplikace při úpravě.

---

## 2. Architektura a Modularizace Reactu
Aplikace je rozdělena na následující komponenty, přičemž každá je izolovaná ve svém souboru (každá < 300 řádků, pouze AdminPanel < 500 řádků):

1.  `src/App.jsx` (Hlavní koordinátor):
    *   Spravuje globální stavy (články, tištěné magazíny, aktivní zóny reklam, téma a aktivní záložka).
    *   Zajišťuje **URL Hash Směrování (Routing)** a naslouchání události `hashchange`.
    *   Obsahuje persistentní audio přehrávač (Sticky Audio Bar).
2.  `src/components/Header.jsx`:
    *   Vykresluje hlavní menu, přepínač Dark/Light módu a simulátor reálného času.
3.  `src/components/MagazineView.jsx`:
    *   Čtenářský magazín: kategorie, filtrování článků, postranní panel s reklamami a tištěným časopisem.
4.  `src/components/ArticleModal.jsx`:
    *   Detail článku (modal) s podporou vykreslování formátovaných Notion-style bloků přes HTML safe renderer.
5.  `src/components/PdfViewer.jsx`:
    *   Vylepšená PDF flipbook čtečka se zvukovou syntézou (Web Audio API), stahováním a sdílením konkrétních stránek přes hash odkaz.
6.  `src/components/AdminPanel.jsx`:
    *   Administrační panel: nástěnka se statistikami, redakční kalendář (timeline) s odpočtem plánovaného publikování, blokový editor a vizuální mapa reklamních zón.
7.  `src/components/BlockContentEditable.jsx`:
    *   ContentEditable komponenta zajišťující psaní v blokovém editoru bez ztráty caret focusu.

---

## 3. SEO a Crawler Indexovatelnost
*   **URL Deep Linking**: Každý detail článku a strana časopisu má unikátní hash odkaz (`#rozhovor-{id}` a `#casopis-{id}-strana-{strana}`).
*   **Standardní HTML Odkazy**: Všechny prokliky na karty a hotspots musí používat sémantické tagy `<a>` s `href`, aby je roboti (Google, Seznam) mohli crawlerovat.
*   **SEO Shadow DOM**: Všechny texty článků a PDF jsou v renderu přítomny v neviditelném elementu `#seo-shadow-dom` pro stoprocentní indexaci.
