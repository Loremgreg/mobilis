# Mobilis Physio — Instructions pour Claude Code

## Contexte du projet
Site web statique pour **Mobilis Physio**, un service de physiothérapie mobile premium en Allemagne.
- Cible : Privatpatienten et Selbstzahler, 40–75 ans, pouvoir d'achat élevé
- Positionnement : premium, clinique, individuel — pas un service générique
- Langue du site : **allemand**
- Langue des instructions : **français**

---

## Règle n°1 — Lire le PRD avant toute action
Le fichier `PRD.md` contient TOUTES les spécifications :
contenu, design, structure, textes allemands exacts.
**Ne jamais inventer de contenu. Ne jamais dévier du PRD sans instruction explicite.**

---

## Stack technique
- HTML5 sémantique + CSS3 + Vanilla JS uniquement
- Aucun framework (pas Bootstrap, pas Tailwind, pas jQuery)
- Google Fonts uniquement comme ressource externe
- Polices : Cormorant Garamond (titres) + Instrument Sans (corps)

---

## Structure des fichiers

```
/
├── CLAUDE.md
├── PRD.md
├── index.html
├── kontakt.html
├── leistungen.html
├── standorte.html
├── impressum.html
├── datenschutz.html
├── css/
│   ├── reset.css
│   └── style.css
└── js/
    └── main.js
```

## Ordre de construction obligatoire
1. `css/reset.css`
2. `css/style.css` — design system complet en premier
3. `index.html` — homepage
4. `kontakt.html`
5. `standorte.html`
6. `js/main.js`
7. `leistungen.html`
8. `impressum.html`
9. `datenschutz.html`

---

## Workflow de développement frontend

### Skill frontend-design
- **Invoquer le skill `frontend-design`** avant d'écrire du code frontend en début de session.

### Serveur local + Screenshots
- Toujours servir via localhost — ne jamais prendre de screenshot d'une URL `file:///`
- Démarrer le serveur : `npx serve . -l 3000` (ou équivalent) en arrière-plan
- Prendre des screenshots avec Puppeteer pour vérifier le rendu visuel
- Après chaque page créée ou modifiée : screenshot → comparer → corriger → re-screenshot
- Faire au minimum 2 passes de comparaison avant de considérer une page terminée
- Vérifier : spacing/padding, tailles de police, couleurs exactes, alignement, border-radius, ombres, responsive

---

## Règles design (non négociables)
- **Mobile-first** : breakpoints 768px et 1024px
- **Couleurs** : primaire #2A4A3C · accent #C4A265 · fond #F5F0E8
- **Espace négatif** : généreux — l'air = premium
- Pas de pill-buttons (pas de border-radius > 8px sur les boutons)
- Pas de point d'exclamation dans les textes
- Icônes : stroke uniquement, jamais fill
- Chaque section HTML doit être commentée avec son nom
- Images : `<div class="img-placeholder">` + commentaire descriptif du visuel attendu

### Guardrails qualité CSS
- Jamais `transition: all` — toujours cibler les propriétés exactes (`transform`, `opacity`, `background-color`)
- Chaque élément cliquable doit avoir des états `:hover`, `:focus-visible` et `:active`
- Ombres teintées avec la couleur primaire en rgba — jamais du noir pur
- Système de profondeur : surfaces base → élevées → flottantes (pas tout au même plan z)
- Overlays sur images placeholder : gradient `linear-gradient(to top, rgba(0,0,0,0.5), transparent)`

---

## Règles SEO (priorité haute)
Le SEO est la principale source d'acquisition. Appliquer rigoureusement :

### Meta tags — chaque page doit avoir :
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>[Titre optimisé]</title>
<meta name="description" content="[160 caractères max]">
<link rel="canonical" href="https://www.mobilis-physio.de/[page]">
```

### Mots-clés principaux à intégrer naturellement :
- `Physiotherapie Hausbesuch` → H1 de la homepage
- `Mobile Physiotherapie` → sous-titre homepage, meta descriptions
- `Privatpatienten` → homepage, meta tags, page Leistungen
- `Hausbesuch München` / `Hausbesuch Starnberg` etc. → page Standorte
- `Physiotherapie Hausbesuch München` → title tag homepage

### Règles HTML pour le SEO :
- Un seul `<h1>` par page
- Hiérarchie des titres respectée : H1 → H2 → H3
- Tous les `<img>` doivent avoir un attribut `alt` descriptif en allemand
- Les liens internes doivent avoir des textes d'ancre descriptifs
- Pas de liens brisés

### Page Standorte — SEO local prioritaire :
- Chaque ville a un `<h2>` contenant le nom exact de la ville
- Le terme "Physiotherapie Hausbesuch" apparaît dans chaque bloc ville
- Meta title : `Physiotherapie Hausbesuch München & Umgebung | Mobilis Physio`
- Meta description : mentionner toutes les villes dans les 160 caractères

### Données structurées (Schema.org) — à ajouter dans index.html :
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Mobilis Physio",
  "description": "Mobile Physiotherapie Hausbesuch für Privatpatienten im Raum München",
  "url": "https://www.mobilis-physio.de",
  "email": "info@mobilis-physio.de",
  "areaServed": [
    "München", "Starnberg", "Weilheim", 
    "Murnau am Staffelsee", "Garmisch-Partenkirchen", "Tutzing"
  ],
  "priceRange": "125€"
}
</script>
```

---

## Mentions légales à signaler
Les éléments suivants sont des **placeholders légaux** — les marquer avec un commentaire HTML `<!-- ⚠️ À COMPLÉTER -->` :
- Impressum : nom complet, adresse, numéro de téléphone
- Datenschutz : coordonnées du responsable de traitement
- La mention "Ohne Verordnung möglich" → `<!-- ⚠️ À confirmer légalement avant mise en ligne -->`

---

## Comportement attendu
- Si une information manque dans le PRD → insérer `<!-- À COMPLÉTER -->` et continuer
- Ne jamais bloquer la construction pour une information manquante
- Signaler en fin de fichier les points nécessitant une intervention humaine
- Tester mentalement la responsivité de chaque section avant de passer à la suivante
