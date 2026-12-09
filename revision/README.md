# Révision du test dispensatoire de recherche opérationnelle

Trois documents LaTeX (XeLaTeX, MiKTeX), avec leur PDF :

| Document | Contenu |
|---|---|
| `1_enonces` | Énoncés de tous les exercices du cours, dans l'ordre : PERT (exemple du cours, exercices 1 à 4, prépa, tâches fictives), PERT-COST (exemples, exercices 1 à 3, prépa 2022, annexe 1), PERT écrit en PL, PL1 à PL11, PNL PL12 à PL19, feuilles de prépa 2022 et 2024. |
| `2_corriges` | Corrigés rédigés comme le prof les attend : les 4 étapes du PERT (matrice, AON, AOA avec jalons X/Y, Gantt), le CPM boucle par boucle avec bilan à chaque étape et courbe coût-durée (format du corrigé COST90), les modèles IOCB, les résolutions à la main (sommets, simplexe, dual, Lagrange) et les conclusions chiffrées. |
| `3_methodes` | Une méthode générale par type de problème, un exemple résolu à chaque fois, des exercices d'entraînement avec leurs solutions, la check-list de copie et le plan de révision. |

## Compilation

```
python -I outils/gen.py              # graphes PERT, tableaux, Gantt, boucles CPM (dossier gen/)
python -I outils/extrait_rapport.py  # chapitres PL1-PL19 du rapport, sans les scripts MATLAB
python -I outils/gen_methodes.py     # exemples et solutions des exercices d'entraînement
latexmk -xelatex 1_enonces.tex
latexmk -xelatex 2_corriges.tex
latexmk -xelatex 3_methodes.tex
```

## Vérifications

- PERT : dates recalculées par programme (ES, EF, LS, LF, slack) pour chaque exercice.
- PERT-COST : pour chaque exercice, la méthode CPM du cours donne le même résultat que l'optimum exact (énumération de toutes les durées possibles). L'exercice 1 retrouve le corrigé COST90 du prof (8 jours, 840).
- PL et PNL de préparation : solutions confirmées avec MATLAB (`linprog`, `fmincon`).
- Exercice 4 (scooter) : l'arbre de l'énoncé est lu ainsi : C après B, E et H ; E après A ; D après C ; F après B ; G après D et F. À confirmer avec le prof.
