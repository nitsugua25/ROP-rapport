// Exporte, a partir de figures_ggb.js, les fichiers de saisie GeoGebra :
//  - saisie_geogebra.md  : commandes a copier dans la barre de saisie
//  - saisie_geogebra.csv : memes commandes, format tableur (separateur ;)
//  - modele_tableur_PL.csv : valeurs pour le modele Programmation_lineaire.ggb
// Usage : node exporter_saisie.js                                   (rapport : PL1-PL19)
//         node exporter_saisie.js figures_revision.js saisie_revision (documents de revision)
const fs = require('fs');
const path = require('path');
const FICHIER_FIGS = process.argv[2] || 'figures_ggb.js';
const PREFIXE = process.argv[3] || 'saisie_geogebra';
const REVISION = FICHIER_FIGS !== 'figures_ggb.js';
const FIGS = require(path.join(__dirname, FICHIER_FIGS));

const TITRES = {
  PL1: 'PL1 - Fonderie (T, C)', PL3: 'PL3 - min 3x1 + 4x2', PL5: 'PL5 - Circuits integres',
  PL6: 'PL6 - Produits A et B', PL7: 'PL7 - Mobilier de bibliotheque',
  PL8a: 'PL8 (a) - Primal max 10x1 + 24x2', PL8b: 'PL8 (b) - Primal max 6x1 + 4x2',
  PL9: 'PL9 - Raffinerie (relaxation continue + optimum entier)',
  PL11p: 'PL11 - Primal (voitures A et B)', PL11d: 'PL11 - Dual (prix u et v)',
  PL12: 'PL12 - max 4x1 + 6x2 sur le cercle', PL13: 'PL13 - Autoroute (x = PC, y = PB)',
  PL14: 'PL14 - Tremie (x = h, y = k)', PL15: 'PL15 - Reacteur (x = R, y = H)',
  PL16: 'PL16 - Generateurs', PL17: 'PL17 - Canette (x = R, y = H)',
  PL18: 'PL18 - Parallelepipede reduit a (y, z) avec x = 2y (x = y, y = z)',
  PL19: 'PL19 - Antenne',
};

// Commande telle qu'elle se tape dans GeoGebra (le "&&" s'ecrit aussi "∧")
const commandes = (fig) => {
  const out = [];
  for (const o of fig.objs) {
    if (o.pre) out.push({ cmd: o.pre, cap: '(point auxiliaire, a masquer)' });
    out.push({ cmd: o.cmd, cap: o.cap || '' });
  }
  const [x0, y0, x1, y1] = fig.zoom;
  out.push({ cmd: `ZoomIn(${x0}, ${y0}, ${x1}, ${y1})`, cap: 'cadrage de la vue' });
  return out;
};

// ---- Markdown -------------------------------------------------------------
let md = `# Saisie GeoGebra des exercices a deux variables

Ouvrir **GeoGebra Classique**, puis pour chaque exercice :

1. *Fichier > Nouveau* ;
2. copier les commandes du bloc, une ligne a la fois, dans la **barre de saisie** ;
3. si une legende est indiquee, clic droit sur l'objet > *Proprietes* > *Legende*,
   et choisir *Afficher l'etiquette : Legende* ;
4. la droite d'iso-objectif (\`iso\`) est a mettre en rouge, en pointilles ;
5. faire la capture (*Fichier > Exporter > Graphique en PNG*).

Les fichiers \`.ggb\` deja construits se trouvent aussi dans ce dossier${REVISION ? " (sous-dossier `revision/`)" : ""} (ouvrir
directement avec GeoGebra). Les axes : x = 1re variable, y = 2e variable.

Remarque : dans GeoGebra, \`x\` et \`y\` sont toujours les variables des axes,
\`&&\` est le ET logique (aussi note \`∧\`) et une inegalite comme
\`x+y<=2 && x>=0 && y>=0\` colore directement le domaine admissible.
`;
for (const fig of FIGS) {
  md += `\n## ${TITRES[fig.name] || fig.title || fig.name}\n\nAxes : **${fig.axes[0]}** (horizontal), **${fig.axes[1]}** (vertical)\n\n\`\`\`\n`;
  for (const c of commandes(fig)) md += c.cmd + '\n';
  md += '```\n\n| Objet | Legende |\n|---|---|\n';
  for (const c of commandes(fig)) if (c.cap) md += `| \`${c.cmd.split(/[:=(]/)[0].trim()}\` | ${c.cap} |\n`;
}
fs.writeFileSync(path.join(__dirname, PREFIXE + '.md'), md);

// ---- CSV des commandes --------------------------------------------------------
const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
let csv = '﻿exercice;ordre;commande GeoGebra;legende;axe x;axe y\n';
for (const fig of FIGS) {
  commandes(fig).forEach((c, k) => {
    csv += [fig.name, k + 1, q(c.cmd), q(c.cap), q(fig.axes[0]), q(fig.axes[1])].join(';') + '\n';
  });
}
fs.writeFileSync(path.join(__dirname, PREFIXE + '.csv'), csv);

// ---- CSV pour le modele Programmation_lineaire.ggb ---------------------------
// Lignes 2 a 4 du tableur : contraintes a.x1 + b.x2 (<= ou >=) c  (colonnes A, B, C)
// Lignes 5 et 6 : droites verticales x1 = C/A ; lignes 7 et 8 : horizontales x2 = C/B
// Ligne 12 : coefficients de l'objectif (A12 = coef x1, B12 = coef x2)
const PL = REVISION ? require('./pl_revision.js') : [
  { ex: 'PL1', sens: 'max', obj: [1000, 1200], c: [[8, 4, 160, '<='], [4, 6, 120, '<=']], v: [[34, '<=']], h: [[14, '<=']] },
  { ex: 'PL3', sens: 'min', obj: [3, 4], c: [[1, 1, 9, '>='], [1, -1, 9, '<='], [1, 3, 17, '>=']], v: [[3, '>=']], h: [[10, '<=']] },
  { ex: 'PL5', sens: 'max', obj: [100, 80], c: [[10, 5, 50, '<='], [5, 5, 35, '<='], [5, 15, 80, '<=']], v: [], h: [] },
  { ex: 'PL6', sens: 'max', obj: [160, 240], c: [[300, 400, 240000, '<='], [10, 5, 5600, '<=']], v: [[480, '<=']], h: [[480, '<=']] },
  { ex: 'PL7', sens: 'min', obj: [400, 600], c: [[110, 220, 4400, '>='], [100, 100, 2600, '>=']], v: [[24, '<=']], h: [[16, '<=']] },
  { ex: 'PL8a', sens: 'max', obj: [10, 24], c: [[1, 1, 2, '<='], [1, 4, 4, '<='], [2, 4, 5, '<=']], v: [], h: [] },
  { ex: 'PL8b', sens: 'max', obj: [6, 4], c: [[4, 5, 15, '<='], [0.5, 1, 1, '>='], [4, 1, 12, '<='], [2, 1, 2, '>=']], v: [], h: [] },
  { ex: 'PL9', sens: 'max', obj: [8.1, 9.8], c: [[0.8, 0.44, 24000, '<='], [0.05, 0.1, 2000, '<='], [0.1, 0.36, 6000, '<=']], v: [], h: [] },
  { ex: 'PL11 primal', sens: 'max', obj: [16000, 10000], c: [[1, 1, 400, '<='], [2, 1, 600, '<=']], v: [], h: [] },
  { ex: 'PL11 dual', sens: 'min', obj: [400, 600], c: [[1, 2, 16000, '>='], [1, 1, 10000, '>=']], v: [], h: [] },
];
const num = (x) => String(x).replace('.', ',');           // format Excel FR
let t = '﻿exercice;sens;cellule ligne;role;A (coef x1);B (coef x2);C (second membre);inegalite;remarque\n';
for (const p of PL) {
  p.c.forEach((r, k) => {
    const ligne = k < 3 ? String(k + 2) : '-';
    const rem = k < 3 ? '' : 'le modele ne gere que 3 contraintes obliques : saisir celle-ci en commande';
    t += [p.ex, p.sens, ligne, `contrainte ${k + 1}`, num(r[0]), num(r[1]), num(r[2]), r[3], rem].join(';') + '\n';
  });
  p.v.forEach((r, k) => { t += [p.ex, p.sens, String(5 + k), 'droite verticale x1 = C/A', 1, '', num(r[0]), r[1], ''].join(';') + '\n'; });
  p.h.forEach((r, k) => { t += [p.ex, p.sens, String(7 + k), 'droite horizontale x2 = C/B', '', 1, num(r[0]), r[1], ''].join(';') + '\n'; });
  t += [p.ex, p.sens, '12', 'objectif', num(p.obj[0]), num(p.obj[1]), '', '', ''].join(';') + '\n';
}
fs.writeFileSync(path.join(__dirname, REVISION ? 'modele_tableur_revision.csv' : 'modele_tableur_PL.csv'), t);
console.log('ok');
