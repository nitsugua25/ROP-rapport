# Rapport de recherche opérationnelle

## Exercices du polycopié

Le rapport traite les exercices PL1 à PL19 (parties 2 et 3 du polycopié, p. 103 à 111) :

- `chapters/programmation_lineaire.tex` : PL1 à PL11 ;
- `chapters/programmation_non_lineaire.tex` : PL12 à PL19 ;
- `scripts/` : un script MATLAB par exercice (voir `scripts/README.md`) ;
- `resultats/` : sorties console des scripts, insérées telles quelles dans le rapport (régénérées par `scripts/executer_tout.m`) ;
- `figures/geogebra/` : captures GeoGebra des exercices à deux variables ;
- `geogebra/` : fichiers `.ggb`, commandes à saisir (`saisie_geogebra.md` / `.csv`) et valeurs pour le modèle `Programmation_lineaire.ggb` (`modele_tableur_PL.csv`).

Hypothèses retenues : plafond de 9600 € par fournisseur (PL7), pivot P sur [AB] (PL13), trémie ouverte en haut (PL14), canette avec deux fonds (PL17), boîte fermée (PL18). Montants en € lorsque l'énoncé le précise, sinon en unités monétaires (u.m.).

Régénérer les captures GeoGebra (Chrome + `puppeteer-core` requis) : `node geogebra/generer.js <chemin vers node_modules>`, puis `node geogebra/exporter_saisie.js` pour les fichiers de saisie.

Modèle de rapport LaTeX prévu pour **MiKTeX sous Windows**. Le document est en français et peut accueillir des démonstrations, des équations, des figures et des scripts.

## Préparer MiKTeX

Installez MiKTeX et Perl (par exemple Strawberry Perl), puis vérifiez dans PowerShell que `pdflatex`, `biber` et `latexmk` sont accessibles :

```powershell
pdflatex --version
biber --version
latexmk -v
```

Dans MiKTeX Console, activez l’installation automatique des paquets manquants. Le projet utilise `latexmk` avec XeLaTeX et Biber.

## Compiler

Depuis la racine du projet :

```powershell
latexmk -xelatex -synctex=1 -interaction=nonstopmode -file-line-error main.tex
```

Pour nettoyer les fichiers temporaires :

```powershell
latexmk -C
```

Le PDF généré est `main.pdf` (ignoré par Git). Vous pouvez aussi ouvrir `main.tex` dans TeXstudio et sélectionner XeLaTeX comme moteur, puis Biber pour la bibliographie.

## Organisation

```text
├── main.tex                 # Point d’entrée du document
├── chapters/                # Chapitres à compléter
├── figures/                 # Images et graphiques
├── scripts/                 # Code et expériences numériques
├── references.bib           # Bibliographie BibLaTeX
└── latexmkrc                # Réglages locaux de compilation
```

Les images ajoutées dans `figures/` peuvent être appelées avec `\includegraphics{figures/nom-du-fichier}`. Les scripts sont conservés dans `scripts/`; le rapport donne un exemple d’inclusion avec `listings`.

## Personnalisation

Remplacez les champs auteur, établissement, cours et année dans `main.tex`, puis adaptez les chapitres. Le chapitre de modélisation fournit une notation de base pour un programme linéaire; il ne présume pas du sujet du rapport.

## Dépôt GitHub

Après avoir renseigné les métadonnées du rapport :

```powershell
git add .
git commit -m "Initialise le rapport de recherche opérationnelle"
git remote add origin https://github.com/nitsugua25/ROP-rapport.git
git branch -M main
git push -u origin main
```

Si `origin` existe déjà, vérifiez-le avec `git remote -v` et mettez son URL à jour avec `git remote set-url origin https://github.com/nitsugua25/ROP-rapport.git`.
