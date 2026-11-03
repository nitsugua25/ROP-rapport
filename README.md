# Rapport de recherche opérationnelle

## Exercices du polycopié

Le chapitre `chapters/resultats.tex` retranscrit les exercices repérés à partir de la page 103 du polycopié présent dans le dossier parent. Les scripts MATLAB déjà présents ont été copiés dans `scripts/`. Les résultats et réponses restent à compléter après réception des éléments de correction et vérification des énoncés dont les tableaux ou formules sont mal extraits.

À compléter lors de la prochaine mise à jour :

- renseigner les solutions, valeurs d'objectif et interprétations dans chaque exercice ;
- vérifier le tableau de données de l'exercice 4 et les formules des exercices 3 et 8 directement dans le PDF ;
- valider les scripts récupérés et associer tout script supplémentaire à son exercice ;
- ajouter dans `figures/` les captures GeoGebra manquantes pour les exercices à deux variables qui s'y prêtent, notamment les exercices 9 et 11, puis les citer et les commenter dans le chapitre (la capture existante `figures/pl1geogebra.png` est associée à l'exercice 1) ;
- remplacer les mentions « à compléter » par des conclusions chiffrées et assorties d'unités.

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
