# Scripts MATLAB

Un script par exercice : `PLn.m` correspond à l'exercice n des parties 2 et 3 du polycopié (p. 103 à 111).
Les scripts reprennent les modèles du cours :

- annexe 4 (`linprog`) pour PL1 à PL7 ;
- annexe 2 (primal/dual, notations `OP`, `AP`, `bP`, `OD`, `AD`, `bD`) pour PL8 et PL11 ;
- annexe 5 (`IP1`, remplacé par `intlinprog`, qui le remplace dans les versions récentes de MATLAB) pour PL9 et PL10 ;
- annexe 6 (`fmincon` + fonction `OPTcontNL` placée en fin de script) pour PL12 à PL19.

| Fichier | Exercice | Solveur |
|---|---|---|
| `PL1.m` | Fonderie (tuyaux / contrepoids) | `linprog` |
| `PL2.m` | Transport de conteneurs | `linprog` |
| `PL3.m` | min 3x1 + 4x2 | `linprog` |
| `PL4.m` | POWERCO, 3 centrales → 4 villes | `linprog` |
| `PL5.m` | Circuits intégrés | `linprog` |
| `PL6.m` | Produits A et B | `linprog` |
| `PL7.m` | Mobilier de bibliothèque (9600 € par fournisseur) | `linprog` |
| `PL8.m` | Primal / dual (a) et (b) | `linprog` |
| `PL9.m` | Raffinerie, en nombres entiers | `intlinprog` |
| `PL10.m` | Cocktails, en nombres entiers | `intlinprog` |
| `PL11.m` | Constructeur automobile, primal / dual | `linprog` |
| `PL12.m` | max 4x1 + 6x2 sur le cercle x1² + x2² = 13 | `fmincon` |
| `PL13.m` | Autoroute (pivot P sur [AB]) | `fmincon` |
| `PL14.m` | Trémie ouverte | `fmincon` |
| `PL15.m` | Enceinte de réacteur | `fmincon` |
| `PL16.m` | Gaz entre deux générateurs | `fmincon` |
| `PL17.m` | Canette (2 fonds) | `fmincon` |
| `PL18.m` | Parallélépipède fermé | `fmincon` |
| `PL19.m` | Emplacement de l'antenne | `fmincon` (multi-départ) |
| `executer_tout.m` | Exécute PL1 à PL19 et écrit les sorties dans `../resultats/` | |

`anciens/` contient les anciens fichiers, dont la numérotation ne correspondait pas aux exercices, ainsi que les scripts PERT / PERT-COST (`pl0.m`, `minimum_script.m`), qui ne font pas partie de PL1–PL19.

Exécution complète (depuis ce dossier) :

```powershell
matlab -batch "executer_tout"
```
