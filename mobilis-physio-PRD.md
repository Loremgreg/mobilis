# PRD — Mobilis Physio
## Document de spécification complet pour Claude Code
### Version 1.0 — Homepage + pages principales

---

## INSTRUCTIONS POUR L'AGENT

Tu construis le site web de **Mobilis Physio**, un service de physiothérapie mobile premium en Allemagne.

**Règles absolues :**
- Toutes les instructions sont en français, mais tout le contenu du site est en allemand
- Stack : HTML5 + CSS3 + Vanilla JS uniquement. Pas de framework, pas de Bootstrap, pas de Tailwind
- Mobile-first, entièrement responsif
- Chaque fichier HTML doit être autonome (styles dans style.css, scripts dans main.js)
- Commenter chaque section dans le HTML avec le nom de la section
- Tous les placeholders images sont des `<div>` avec classe `.img-placeholder` et un commentaire descriptif

---

## 1. DESIGN SYSTEM

### 1.1 Couleurs

```css
:root {
  /* Primaires */
  --color-primary:        #2A4A3C;  /* Vert forêt profond — légèrement désaturé pour plus de profondeur */
  --color-primary-hover:  #3D6B5A;  /* Vert hover */
  --color-accent:         #C4A265;  /* Or chaud / miel — ton plus chaud, meilleur contraste sur crème */
  --color-accent-light:   #E8D5B0;  /* Or pâle */
  --color-accent-dark:    #A8884F;  /* Or foncé — pour hover accent et texte doré sur fond clair */

  /* Backgrounds */
  --color-bg:             #F5F0E8;  /* Crème chaud — fond principal */
  --color-bg-alt:         #ECE6DA;  /* Beige plus marqué — meilleure hiérarchie visuelle */
  --color-bg-dark:        #2A4A3C;  /* Fond sombre = couleur primaire */

  /* Textes */
  --color-text-primary:   #1E1E1E;  /* Presque noir */
  --color-text-secondary: #5C5C5C;  /* Gris chaud */
  --color-text-light:     #F5F0E8;  /* Texte sur fond sombre */

  /* UI */
  --color-white:          #FFFFFF;
  --color-border:         #D9D0C0;  /* Bordures subtiles */
}
```

### 1.2 Typographie

```css
/* Import Google Fonts — Instrument Sans remplace DM Sans pour plus de caractère premium */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Instrument+Sans:wght@400;500;600;700&display=swap');

:root {
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body:    'Instrument Sans', sans-serif;

  /* Tailles fluides */
  --text-hero:    clamp(2.8rem, 5vw, 4.8rem);
  --text-h2:      clamp(2rem, 3.5vw, 3.2rem);
  --text-h3:      clamp(1.3rem, 2vw, 1.6rem);
  --text-body:    1rem;
  --text-small:   0.875rem;
  --text-label:   0.75rem;

  /* Interlignage */
  --leading-tight:  1.1;
  --leading-normal: 1.6;
  --leading-loose:  1.8;
}
```

### 1.3 Espacements et Layout

```css
:root {
  --section-py:       clamp(60px, 8vw, 120px);
  --container-max:    1200px;
  --container-px:     clamp(20px, 5vw, 60px);
  --gap-sm:           1rem;
  --gap-md:           2rem;
  --gap-lg:           3rem;
  --gap-xl:           5rem;
  --radius-sm:        4px;
  --radius-md:        8px;
  --radius-lg:        16px;
  --shadow-sm:        0 2px 8px rgba(42, 74, 60, 0.08);
  --shadow-md:        0 8px 24px rgba(42, 74, 60, 0.12);
  --shadow-lg:        0 16px 48px rgba(42, 74, 60, 0.16);

  /* Transitions premium — courbes mesurées, jamais brusques */
  --ease-premium:     cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base:  0.3s var(--ease-premium);
}
```

### 1.4 Breakpoints

```css
/* Mobile first */
/* Tablet  : @media (min-width: 768px)  */
/* Desktop : @media (min-width: 1024px) */
/* Wide    : @media (min-width: 1200px) */
```

### 1.5 DNA Visuel

- Univers : **chaud, dense, premium médical**
- Beaucoup d'espace négatif — l'air est du luxe
- Pas de coins très arrondis (pas de pill-buttons)
- Boutons : rectangulaires avec légère bordure radius (4-6px)
- Icônes : stroke uniquement, pas de fill
- Pas d'exclamation dans les textes
- Typographie Cormorant Garamond pour tous les titres H1/H2
- Instrument Sans pour corps de texte, labels, boutons
- Labels de section : uppercase, letter-spacing large, petite taille, couleur accent

### 1.6 Raffinements visuels premium (ajoutés post-review)

- **Texture de fond** : très léger grain/noise overlay (opacity 0.03) sur le body — ajoute une tactilité "papier de qualité" au fond crème. Implémenté via un pseudo-élément `::after` sur body avec pointer-events: none.
- **Filets décoratifs** : lignes fines (1px solid var(--color-accent) à 30% d'opacité) comme séparateurs entre certaines sections. Renforce l'aspect éditorial/magazine.
- **Transitions** : toutes les transitions utilisent `var(--transition-base)` soit `0.3s cubic-bezier(0.4, 0, 0.2, 1)` — mesurées et soignées, jamais brusques. Remplace les `0.2s ease` du design initial.
- **Animations d'entrée au scroll** : `translateY(24px)` + `opacity 0→1` sur `0.7s` avec cubic-bezier. Pas de bounce, pas de spring. Calme et maîtrise. Déclenchées par IntersectionObserver.
- **Ombres teintées** : les box-shadow utilisent la couleur primaire en rgba (pas du noir) pour une cohérence chromatique.

---

## 2. FICHIERS DU SITE

```
/
├── index.html
├── kontakt.html
├── leistungen.html
├── standorte.html
├── impressum.html
├── datenschutz.html
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── main.js
└── images/
    └── (placeholders commentés dans le HTML)
```

---

## 3. COMPOSANTS GLOBAUX

### 3.1 Reset CSS (reset.css)

CSS reset moderne : box-sizing border-box, margin/padding à 0, img responsive, smooth scroll.

### 3.2 Navigation (identique sur toutes les pages)

```
STRUCTURE :
<nav class="nav">
  <div class="nav__logo">
    <span class="nav__logo-name">Mobilis Physio</span>
    <span class="nav__logo-tagline">Mobile Physiotherapie</span>
  </div>
  <ul class="nav__links">
    <li><a href="leistungen.html">Leistungen</a></li>
    <li><a href="standorte.html">Standorte</a></li>
    <li><a href="index.html#ablauf">Ablauf</a></li>
    <li><a href="index.html#preise">Preise</a></li>
    <li><a href="index.html#faq">FAQ</a></li>
  </ul>
  <a href="kontakt.html" class="btn btn--primary nav__cta">
    Termin anfragen
  </a>
  <button class="nav__hamburger" aria-label="Menu">
    <!-- 3 lignes SVG -->
  </button>
</nav>

COMPORTEMENT (JS) :
- Sticky : position fixed, top 0, z-index 100
- Au scroll > 50px : ajouter classe .nav--scrolled 
  (background var(--color-bg), box-shadow var(--shadow-sm))
- Hamburger : toggle classe .nav--open sur mobile
- Lien actif : classe .active sur la page courante

STYLE :
- Hauteur : 70px
- Background initial : transparent
- Logo-name : font-display, font-weight 600, color primary
- Logo-tagline : font-body, font-size text-small, color text-secondary
- Links : font-body, font-size 0.9rem, color text-primary, 
  hover color primary
- CTA nav : background primary, color white, padding 10px 20px
```

### 3.3 Footer (identique sur toutes les pages)

```
STRUCTURE : 4 colonnes sur desktop, empilées sur mobile

Colonne 1 — Marque :
  Mobilis Physio (font-display, grand)
  "Mobile Physiotherapie für Privatpatienten"
  (petite ligne, color text-secondary)

Colonne 2 — Navigation :
  Leistungen
  Standorte
  Ablauf
  Preise
  FAQ

Colonne 3 — Kontakt :
  info@mobilis-physio.de
  [Téléphone — à compléter plus tard]
  Im Raum München & Umgebung

Colonne 4 — Rechtliches :
  Impressum
  Datenschutz

Barre copyright :
  © 2025 Mobilis Physio. Alle Rechte vorbehalten.

STYLE :
- Background : var(--color-bg-alt)
- Border-top : 1px solid var(--color-border)
- Padding : var(--section-py)
- Titres colonnes : label style (uppercase, letter-spacing)
- Links : color text-secondary, hover color primary
```

### 3.4 Boutons

```css
.btn {
  font-family: var(--font-body);
  font-size: var(--text-small);
  font-weight: 500;
  padding: 14px 28px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: all 0.2s ease;
  letter-spacing: 0.02em;
}

.btn--primary {
  background: var(--color-primary);
  color: var(--color-text-light);
  border: 1px solid var(--color-primary);
}
.btn--primary:hover {
  background: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
}

.btn--outline {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
}
.btn--outline:hover {
  background: var(--color-primary);
  color: var(--color-text-light);
}

.btn--light {
  background: var(--color-white);
  color: var(--color-primary);
  border: 1px solid var(--color-white);
}
```

---

## 4. INDEX.HTML — HOMEPAGE

### Section 01 — Hero

```
ID : #hero
Background : var(--color-bg)

LAYOUT DESKTOP : 2 colonnes 55%/45%
  Gauche : contenu texte
  Droite : image

LAYOUT MOBILE : colonne unique, image sous le texte

CONTENU GAUCHE :
  [Label]
  class="section-label"
  "Privatpatienten · Hausbesuch · München & Umgebung"
  style : uppercase, letter-spacing 0.1em, 
          color accent, font-size text-label

  [H1]
  "Physiotherapie Hausbesuche"
  style : font-display, text-hero, leading-tight,
          color text-primary

  [Sous-titre]
  "Mobile Physiotherapie — individuell, professionell,
  direkt bei Ihnen zu Hause. Im Raum München & Umgebung."
  style : font-body, font-size 1.1rem, 
          color text-secondary, leading-loose,
          max-width 480px, margin-top 1.5rem

  [CTA]
  <a href="kontakt.html" class="btn btn--primary">
    Jetzt Termin anfragen
  </a>
  margin-top : 2.5rem

CONTENU DROITE :
  <div class="img-placeholder hero__image">
    <!-- Photo : thérapeute en action lors d'un Hausbesuch,
         ambiance chaleureuse, pas de fond clinique blanc.
         Format portrait. -->
  </div>
  style : border-radius radius-lg, overflow hidden,
          aspect-ratio 4/5, background color-bg-alt

STYLE SECTION :
  padding-top : clamp(100px, 12vw, 160px)
  padding-bottom : var(--section-py)
```

---

### Section 02 — 6 Cartes Avantages

```
ID : #vorteile
Background : var(--color-bg-alt)

TITRE SECTION (centré) :
  [Label] "Warum Mobilis Physio"
  [H2] "Was uns unterscheidet"

LAYOUT : grille 3 colonnes desktop, 2 colonnes tablet, 
         1 colonne mobile

6 CARTES — structure identique :
  <div class="card card--advantage">
    <div class="card__icon"><!-- icône SVG stroke --></div>
    <h3 class="card__title"></h3>
    <p class="card__text"></p>
  </div>

STYLE CARTE :
  background : var(--color-white)
  padding : 2rem
  border-radius : var(--radius-md)
  box-shadow : var(--shadow-sm)
  border-top : 3px solid var(--color-accent)
  transition : transform 0.2s ease, box-shadow 0.2s ease
  hover : transform translateY(-4px), shadow-md

CONTENU DES 6 CARTES :

  Carte 1 :
    Icône : horloge / montre
    Titre : "Immer derselbe Therapeut"
    Texte : "Kein ständiger Wechsel. Von der ersten
    Sitzung bis zur letzten begleitet Sie dieselbe Person."

  Carte 2 :
    Icône : bouclier / badge
    Titre : "Nur Privatpatienten"
    Texte : "Wir behandeln ausschließlich
    Privatpatienten und Selbstzahler."

  Carte 3 :
    Icône : chronomètre / 60
    Titre : "60 Minuten pro Sitzung"
    Texte : "Jede Sitzung dauert volle 60 Minuten.
    Keine geteilte Aufmerksamkeit, kein Zeitdruck."

  Carte 4 :
    Icône : document / ordonnance
    Titre : "Ohne Verordnung möglich"
    Texte : "Ein Hausbesuch ist auch ohne ärztliche
    Verordnung möglich — unkompliziert und direkt."
    Note HTML : <!-- ⚠️ À confirmer légalement avant mise en ligne -->

  Carte 5 :
    Icône : maison
    Titre : "Keine Wartezeit"
    Texte : "Kein Wartezimmer, keine Anfahrt.
    Ihre Therapie beginnt pünktlich — bei Ihnen zu Hause."

  Carte 6 :
    Icône : graphique montant / flèche
    Titre : "Nachhaltig bessere Ergebnisse"
    Texte : "Individuelle Therapie in vertrauter Umgebung
    führt zu messbaren Fortschritten. Weniger Stress,
    mehr Fokus — bessere Genesung."
```

---

### Section 03 — Problèmes Patients + Leistungen

```
ID : #leistungen
Background : var(--color-bg)

BLOC INTRO (centré, max-width 700px, margin auto) :
  [Label] "Unsere Leistungen"
  [H2] "Physiotherapie, die sich Ihrer Situation anpasst."
  [Texte] "Schmerzen, eingeschränkte Beweglichkeit,
  eine Operation oder Verletzung — jede Situation ist
  anders. Unsere Therapie auch."

LISTE DES 4 SITUATIONS (sous l'intro, alignée gauche) :
  Structure :
  <ul class="situation-list">
    <li class="situation-list__item">
      <span class="situation-list__arrow">→</span>
      <span>texte</span>
    </li>
  </ul>

  Style flèche : color accent, font-weight 500
  Style texte : font-body, color text-secondary, 
                leading-loose

  4 items :
  → "Sie haben eine Operation oder Verletzung hinter
     sich und brauchen gezielte Rehabilitation"
  → "Sie leiden unter Rücken-, Nacken- oder
     Gelenkschmerzen — akut oder chronisch"
  → "Ihre Beweglichkeit ist eingeschränkt und
     beeinträchtigt Ihren Alltag"
  → "Sie möchten in Ihrer gewohnten Umgebung
     behandelt werden"

SÉPARATEUR VISUEL :
  Ligne subtile + texte centré "Unsere Therapiebereiche"
  margin-top / margin-bottom : var(--gap-xl)

GRILLE 6 CARTES LEISTUNGEN :
  Layout : 3 colonnes desktop, 2 tablet, 1 mobile

  Structure carte :
  <article class="card card--service">
    <div class="card__header">
      <div class="card__icon"><!-- icône SVG --></div>
      <h3 class="card__title"></h3>
      <p class="card__subtitle"></p>
    </div>
    <p class="card__text"></p>
    <a href="leistungen.html#[id]" class="card__link">
      Mehr erfahren →
    </a>
  </article>

  Style carte :
    background : var(--color-white)
    border-radius : var(--radius-md)
    box-shadow : var(--shadow-sm)
    overflow : hidden
    hover : translateY(-4px), shadow-md

  Style card__subtitle :
    color : var(--color-accent)
    font-style : italic
    font-size : var(--text-small)

  CONTENU 6 CARTES :

  Carte 1 (id: operation) :
    Icône : scalpel
    Titre : "Rehabilitation nach Operationen"
    Sous-titre : "Knie · Hüfte · Schulter · Wirbelsäule"
    Texte : "Nach orthopädischen Eingriffen (z. B. Knie,
    Hüfte, Schulter) zur gezielten Wiederherstellung
    von Beweglichkeit und Kraft."

  Carte 2 (id: schmerzen) :
    Icône : éclair / douleur
    Titre : "Therapie bei Schmerzen"
    Sous-titre : "Rücken · Nacken · Gelenke"
    Texte : "Gezielte Behandlung bei Rücken-, Nacken-
    oder Gelenkschmerzen zur nachhaltigen Linderung."

  Carte 3 (id: mobilitaet) :
    Icône : personne qui marche
    Titre : "Behandlung bei eingeschränkter Mobilität"
    Sous-titre : "Alltag · Selbstständigkeit · Beweglichkeit"
    Texte : "Gezielte Verbesserung der Beweglichkeit und
    Förderung Ihrer Selbstständigkeit im Alltag."

  Carte 4 (id: verletzungen) :
    Icône : bandage
    Titre : "Rehabilitation nach Verletzungen"
    Sous-titre : "Muskeln · Bänder · Sehnen"
    Texte : "Strukturierte Rehabilitation zur sicheren
    Rückkehr in Alltag und Aktivität."

  Carte 5 (id: schwindel) :
    Icône : équilibre
    Titre : "Therapie bei Schwindel und Gleichgewichtsstörungen"
    Sous-titre : "Stabilität · Sicherheit · Sturzprävention"
    Texte : "Gezielte Übungen zur Verbesserung von
    Stabilität und Sicherheit im Alltag."

  Carte 6 (id: nachsorge) :
    Icône : flèche montante
    Titre : "Nachsorge nach Reha-Aufenthalt"
    Sous-titre : "Fortschritte sichern · Rückfälle vermeiden"
    Texte : "Kontinuierliche Therapie zur Stabilisierung
    und Weiterentwicklung der Fortschritte."
```

---

### Section 04 — Ablauf

```
ID : #ablauf
Background : var(--color-bg-alt)

LAYOUT DESKTOP : 2 colonnes 40%/60%
  Gauche : titre + description + image
  Droite : 4 étapes

LAYOUT MOBILE : colonne unique

CONTENU GAUCHE :
  [Label] "Unser Ablauf"
  [H2] "Der Ablauf unserer Hausbesuche"
  [Texte] "Kontakt aufnehmen, Termin vereinbaren —
  wir kümmern uns um den Rest. Professionelle
  Physiotherapie direkt bei Ihnen zu Hause."
  [Image placeholder]
  <!-- Photo : matériel de physiothérapie 
       ou thérapeute qui prépare sa visite -->
  style : margin-top 2rem, border-radius radius-md

CONTENU DROITE — 4 ÉTAPES :
  Structure :
  <div class="steps">
    <div class="step">
      <div class="step__number">01</div>
      <div class="step__content">
        <h3 class="step__title"></h3>
        <p class="step__text"></p>
      </div>
    </div>
  </div>

  Style step__number :
    font-display, font-size 4rem, font-weight 700,
    color var(--color-accent), opacity 0.4,
    line-height 1, margin-bottom -1rem (overlap décoratif)

  Ligne de connexion entre étapes :
    border-left : 1px solid var(--color-border)
    margin-left : calcul selon position numéro

  CONTENU 4 ÉTAPES :

  Étape 01 :
    Titre : "Kontaktaufnahme"
    Texte : "Via Kontaktformular oder E-Mail —
    wir melden uns innerhalb von 24 Stunden."

  Étape 02 :
    Titre : "Erstgespräch"
    Texte : "Wir besprechen Ihre Situation,
    Ihre Beschwerden und die nächsten Schritte."

  Étape 03 :
    Titre : "Behandlungsplan"
    Texte : "Beim ersten Termin: Befunderhebung
    und individueller Therapieplan."

  Étape 04 :
    Titre : "Therapie bei Ihnen"
    Texte : "60-minütige Behandlung — direkt
    bei Ihnen zu Hause."
```

---

### Section 05 — Preise

```
ID : #preise
Background : var(--color-bg)

LAYOUT DESKTOP : 2 colonnes 50%/50%
  Gauche : texte de présentation
  Droite : carte de prix

CONTENU GAUCHE :
  [Label] "Für Privatpatienten & Selbstzahler"
  [H2] "Unsere Preise"
  [Texte] "Transparente Preise, keine versteckten
  Kosten. Alles Notwendige für Ihre Therapie
  ist inklusive."

CARTE DROITE :
  class="price-card"
  background : var(--color-white)
  border-radius : var(--radius-lg)
  box-shadow : var(--shadow-lg)
  padding : 2.5rem
  border-top : 4px solid var(--color-accent)

  [Prix principal]
  <div class="price-card__amount">
    <span class="price-card__number">125</span>
    <span class="price-card__currency">€</span>
    <span class="price-card__unit">/ Sitzung</span>
  </div>
  style number : font-display, 4rem, color primary
  style unit : font-body, text-secondary

  [Sous-prix]
  "60 Minuten · Hausbesuch"
  style : text-small, color text-secondary,
          border-bottom 1px solid border, padding-bottom 1.5rem

  [Checklist]
  <ul class="price-card__list">
    <li>✓ Anfahrt inklusive</li>
    <li>✓ Komplettes Equipment mitgebracht</li>
    <li>✓ Individueller Behandlungsplan</li>
    <li>✓ Abrechnung über Ihre PKV möglich</li>
  </ul>
  style ✓ : color var(--color-accent), font-weight 600

  [CTA]
  <a href="kontakt.html" class="btn btn--primary" 
     style="width:100%; text-align:center; margin-top:2rem">
    Jetzt Termin anfragen
  </a>
```

---

### Section 06 — Avis Clients (Placeholder)

```
ID : #bewertungen
Background : var(--color-bg-alt)

NOTE HTML :
<!-- ⚠️ SECTION DÉSACTIVÉE — À activer avec de vrais avis
     Structure prête mais cachée (display:none ou 
     classe .section--hidden) -->

STRUCTURE PRÉPARÉE MAIS CACHÉE :
  [Label] "Bewertungen"
  [H2] "Was unsere Patienten sagen"
  Grille 3 cartes (structure identique prête à remplir)
```

---

### Section 07 — FAQ

```
ID : #faq
Background : var(--color-bg)

TITRE (centré) :
  [Label] "FAQ"
  [H2] "Häufig gestellte Fragen"

STRUCTURE ACCORDION :
  <div class="faq">
    <div class="faq__item">
      <button class="faq__question" aria-expanded="false">
        <span>Question</span>
        <span class="faq__icon">+</span>
      </button>
      <div class="faq__answer" hidden>
        <p>Réponse</p>
      </div>
    </div>
  </div>

STYLE :
  - Pas de box/card — ligne de séparation entre items
  - border-bottom : 1px solid var(--color-border)
  - Question : font-body, font-weight 500, 
               padding 1.5rem 0, cursor pointer,
               display flex, justify-content space-between
  - Réponse : font-body, color text-secondary,
              leading-loose, padding-bottom 1.5rem
  - Icône +/× : color accent, font-size 1.5rem,
                transition transform 0.2s
  - Quand ouvert : icône devient ×, 
                   aria-expanded="true"

JS ACCORDION :
  Un seul item ouvert à la fois.
  Toggle aria-expanded et hidden attribute.
  Animation hauteur avec CSS max-height transition.

8 QUESTIONS / RÉPONSES :

  Q1 : "Was ist mobile Physiotherapie und 
        für wen ist sie geeignet?"
  R1 : "Mobile Physiotherapie bedeutet: Der Therapeut
  kommt zu Ihnen — mit allem notwendigen Equipment.
  Sie erhalten dieselbe klinische Qualität wie in einer
  Praxis, in Ihrer gewohnten Umgebung. Unser Angebot
  richtet sich an Privatpatienten und Selbstzahler, die
  Wert auf individuelle, hochwertige Betreuung legen."

  Q2 : "Wie lange dauert eine Sitzung?"
  R2 : "Jede Sitzung dauert 60 Minuten — ohne Ausnahme.
  Keine geteilte Aufmerksamkeit, kein Zeitdruck."

  Q3 : "Was kostet ein Hausbesuch — 
        und was ist inklusive?"
  R3 : "Eine Sitzung kostet 125 €. Darin enthalten:
  Anfahrt, komplettes Therapieequipment und ein
  individueller Behandlungsplan. Keine versteckten Kosten."

  Q4 : "Übernimmt meine private Krankenversicherung 
        die Kosten?"
  R4 : "Viele private Krankenversicherungen erstatten
  physiotherapeutische Hausbesuche — je nach Tarif
  vollständig oder teilweise. Wir stellen Ihnen eine
  ordentliche Rechnung, die Sie direkt bei Ihrer
  Versicherung einreichen können. Wir empfehlen, dies
  vorab mit Ihrer PKV zu klären."

  Q5 : "Benötige ich ein ärztliches Rezept?"
  R5 : "Nein. Ein Hausbesuch ist auch ohne ärztliche
  Verordnung möglich."
  Note HTML : <!-- ⚠️ À confirmer légalement -->

  Q6 : "Was muss ich für den Hausbesuch vorbereiten?"
  R6 : "Stellen Sie sicher, dass Sie zum vereinbarten
  Termin zu Hause sind und 60 Minuten Zeit haben.
  Tragen Sie bequeme, sportliche Kleidung. Falls
  vorhanden: ärztliche Unterlagen oder Befunde
  bereithalten. Alles andere bringen wir mit."

  Q7 : "In welchen Regionen sind Sie tätig?"
  R7 : "Wir sind im Raum München und Umgebung tätig —
  darunter Weilheim, Murnau am Staffelsee,
  Garmisch-Partenkirchen, Tutzing und Starnberg.
  Kontaktieren Sie uns mit Ihrer Postleitzahl — wir
  antworten innerhalb von 24 Stunden."

  Q8 : "Wie kann ich einen Termin vereinbaren?"
  R8 : "Senden Sie uns einfach eine Anfrage über unser
  Kontaktformular oder per E-Mail an
  info@mobilis-physio.de. Wir melden uns innerhalb
  von 24 Stunden bei Ihnen."
```

---

### Section 08 — CTA Final

```
ID : #cta-final
Background : var(--color-bg-dark)  /* fond sombre */

LAYOUT : centré, max-width 600px, margin auto

CONTENU :
  [Label]
  "Privatpatienten & Selbstzahler"
  style : color var(--color-accent), uppercase

  [H2]
  "Bereit für Ihre erste Behandlung?"
  style : font-display, text-h2, color text-light

  [Sous-titre]
  "Wir melden uns innerhalb von 24 Stunden."
  style : color text-light, opacity 0.7,
          margin-top 1rem

  [CTA]
  <a href="kontakt.html" class="btn btn--light">
    Jetzt Termin anfragen
  </a>
  margin-top : 2.5rem
```

---

## 5. KONTAKT.HTML — Page de contact

```
TITRE DE PAGE : "Termin anfragen — Mobilis Physio"

HERO SIMPLE :
  Background : var(--color-bg-alt)
  Padding : 120px top (pour la nav), 60px bottom
  [H1] "Jetzt Termin anfragen"
  [Sous-titre] "Wir melden uns innerhalb von
  24 Stunden bei Ihnen."

LAYOUT FORMULAIRE :
  2 colonnes desktop : formulaire gauche, 
  infos contact droite
  1 colonne mobile : empilé

FORMULAIRE (gauche) :
  <form class="contact-form" 
        action="mailto:info@mobilis-physio.de" 
        method="POST">

  Ligne 1 — 2 champs côte à côte :
    <input type="text" name="vorname" 
           placeholder="Vorname" required>
    <input type="text" name="nachname" 
           placeholder="Nachname" required>

  Ligne 2 — 2 champs côte à côte :
    <input type="email" name="email" 
           placeholder="E-Mail" required>
    <input type="tel" name="telefon" 
           placeholder="Telefon" required>

  Ligne 3 — 1 champ pleine largeur :
    <input type="text" name="plz" 
           placeholder="Postleitzahl" required>

  Ligne 4 — Dropdown service :
    <select name="therapie">
      <option value="">Therapie auswählen (Optional)</option>
      <option>Rehabilitation nach Operationen</option>
      <option>Therapie bei Schmerzen</option>
      <option>Behandlung bei eingeschränkter Mobilität</option>
      <option>Rehabilitation nach Verletzungen</option>
      <option>Therapie bei Schwindel und 
               Gleichgewichtsstörungen</option>
      <option>Nachsorge nach Reha-Aufenthalt</option>
      <option>Sonstiges</option>
    </select>

  Ligne 5 — Radio buttons assurance :
    <fieldset>
      <legend>Versicherungsstatus</legend>
      <label>
        <input type="radio" name="versicherung" 
               value="privat" required>
        Privatversichert
      </label>
      <label>
        <input type="radio" name="versicherung" 
               value="selbstzahler">
        Selbstzahler
      </label>
    </fieldset>

  Ligne 6 — Textarea :
    <textarea name="nachricht" 
              placeholder="Ihre Nachricht (Optional)" 
              rows="4"></textarea>

  Ligne 7 — Datenschutz checkbox :
    <label class="checkbox-label">
      <input type="checkbox" required>
      Ich habe die 
      <a href="datenschutz.html">Datenschutzerklärung</a> 
      gelesen und bin einverstanden.
    </label>

  Bouton submit :
    <button type="submit" class="btn btn--primary">
      Unverbindlich anfragen
    </button>

  </form>

BLOC CONTACT ALTERNATIF (droite) :
  [Label] "Oder kontaktieren Sie uns direkt"
  [H3] "Wir sind für Sie da."
  [Texte] "Sie erhalten innerhalb von 24 Stunden
  eine Antwort von uns."

  [Email]
  📧 info@mobilis-physio.de

  [Téléphone — placeholder]
  📞 [Wird in Kürze verfügbar]

  [Région]
  📍 Im Raum München & Umgebung

STYLE FORMULAIRE :
  Champs : border 1px solid color-border, 
           border-radius radius-sm, padding 14px,
           font-body, background white,
           focus : border-color primary, outline none
  Labels : font-body, text-small, color text-secondary
  Fieldset : border none, padding 0
  Erreur : border-color rouge, message sous le champ
```

---

## 6. STANDORTE.HTML — Page des zones d'intervention

```
TITRE : "Standorte — Mobilis Physio"

HERO :
  [H1] "Unsere Standorte"
  [Sous-titre] "Mobile Physiotherapie im Raum
  München und Umgebung — direkt bei Ihnen zu Hause."

INTRO TEXTE :
  "Wir sind im Großraum München tätig und kommen
  direkt zu Ihnen nach Hause. Unser Einzugsgebiet
  umfasst aktuell folgende Regionen:"

GRILLE 6 CARTES (3+3) :
  Une carte par ville

  Structure :
  <div class="location-card">
    <div class="location-card__icon">📍</div>
    <h2 class="location-card__city">Ville</h2>
    <p class="location-card__region">Région / Landkreis</p>
    <p class="location-card__text">
      Texte court sur la zone
    </p>
    <a href="kontakt.html" class="btn btn--outline">
      Termin anfragen
    </a>
  </div>

  6 VILLES :

  Murnau am Staffelsee :
    Région : "Landkreis Garmisch-Partenkirchen"
    Texte : "Mobile Physiotherapie Hausbesuch
    in Murnau am Staffelsee und Umgebung."

  Weilheim :
    Région : "Landkreis Weilheim-Schongau"
    Texte : "Mobile Physiotherapie Hausbesuch
    in Weilheim und Umgebung."

  Garmisch-Partenkirchen :
    Région : "Landkreis Garmisch-Partenkirchen"
    Texte : "Mobile Physiotherapie Hausbesuch
    in Garmisch-Partenkirchen und Umgebung."

  Tutzing :
    Région : "Landkreis Starnberg"
    Texte : "Mobile Physiotherapie Hausbesuch
    in Tutzing und am Starnberger See."

  Starnberg :
    Région : "Landkreis Starnberg"
    Texte : "Mobile Physiotherapie Hausbesuch
    in Starnberg und Umgebung."

  München :
    Région : "Stadtgebiet München & Umland"
    Texte : "Mobile Physiotherapie Hausbesuch
    in München und dem Münchner Umland."

NOTE SEO IMPORTANTE :
  - Chaque carte doit avoir un H2 avec le nom de la ville
  - Le mot "Physiotherapie Hausbesuch" doit apparaître
    dans chaque description
  - Meta title de la page : 
    "Physiotherapie Hausbesuch München & Umgebung | Mobilis Physio"
  - Meta description :
    "Mobile Physiotherapie Hausbesuch im Raum München —
    Murnau, Weilheim, Garmisch, Starnberg, Tutzing.
    Nur Privatpatienten. Jetzt Termin anfragen."

CTA FINAL (bas de page) :
  Même structure que homepage CTA final
```

---

## 7. MAIN.JS — Comportements JavaScript

```javascript
// 1. Navigation sticky avec effet scroll
// Au scroll > 50px : ajouter .nav--scrolled
// Au scroll <= 50px : retirer .nav--scrolled

// 2. Menu hamburger mobile
// Toggle .nav--open sur l'élément nav
// Fermer au clic sur un lien

// 3. Accordion FAQ
// Un seul item ouvert à la fois
// Toggle aria-expanded="true/false"
// Toggle attribut hidden sur .faq__answer
// Changer icône + en ×
// Utiliser max-height pour animation fluide

// 4. Smooth scroll
// Sur tous les liens href="#ancre"
// Compensation offset pour la nav sticky (70px)

// 5. Animation d'entrée au scroll (optionnel)
// IntersectionObserver sur les sections
// Classe .visible ajoutée quand visible
// CSS : opacity 0 → 1, translateY 20px → 0
//       transition 0.6s ease

// 6. Validation formulaire contact
// Vérifier champs requis avant submit
// Afficher message d'erreur inline
// Message de succès après soumission
```

---

## 8. SEO — META TAGS

### index.html
```html
<title>Physiotherapie Hausbesuch München | Mobilis Physio</title>
<meta name="description" content="Mobile Physiotherapie Hausbesuch 
im Raum München für Privatpatienten. 60 Minuten, individuell, 
direkt bei Ihnen zu Hause. Jetzt Termin anfragen.">
<meta name="keywords" content="Physiotherapie Hausbesuch München, 
Mobile Physiotherapie, Privatpatienten, Hausbesuch Physiotherapeut">
<link rel="canonical" href="https://www.mobilis-physio.de/">
```

### standorte.html
```html
<title>Standorte | Physiotherapie Hausbesuch München & Umgebung</title>
<meta name="description" content="Mobile Physiotherapie Hausbesuch 
in München, Starnberg, Weilheim, Murnau, Garmisch-Partenkirchen 
und Tutzing. Nur Privatpatienten.">
```

---

## 9. PROMPT DE DÉMARRAGE POUR CLAUDE CODE

```
Tu construis le site web complet de Mobilis Physio,
un service de physiothérapie mobile premium en Allemagne.

Toutes les spécifications détaillées se trouvent dans 
le document PRD ci-joint. Suis-le à la lettre.

Ordre de construction :
1. css/reset.css
2. css/style.css (design system complet + tous les composants)
3. index.html (homepage complète)
4. kontakt.html
5. standorte.html
6. js/main.js
7. leistungen.html (structure de base)
8. impressum.html (structure vide avec mentions légales standard)
9. datenschutz.html (structure vide)

Règles absolues :
- HTML5 sémantique, CSS3, Vanilla JS uniquement
- Aucun framework, aucune librairie externe sauf Google Fonts
- Mobile-first, entièrement responsif
- Commenter chaque section HTML avec son nom
- Placer tous les textes exactement comme spécifiés dans le PRD
- Images = div.img-placeholder avec commentaire descriptif
- Marquer ⚠️ les points à confirmer légalement en commentaire HTML
- Ne pas inventer de contenu — si quelque chose manque, 
  mettre un commentaire <!-- À COMPLÉTER -->

Design :
- Univers chaud, dense, premium médical
- Cormorant Garamond (display) + DM Sans (body)
- Primaire : #2A4A3C · Accent : #C4A265 · BG : #F5F0E8
- Beaucoup d'espace négatif
- Pas de pill-buttons, pas d'exclamations dans les textes

Commence par reset.css, puis style.css.
```
