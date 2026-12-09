# Saisie GeoGebra des exercices a deux variables

Ouvrir **GeoGebra Classique**, puis pour chaque exercice :

1. *Fichier > Nouveau* ;
2. copier les commandes du bloc, une ligne a la fois, dans la **barre de saisie** ;
3. si une legende est indiquee, clic droit sur l'objet > *Proprietes* > *Legende*,
   et choisir *Afficher l'etiquette : Legende* ;
4. la droite d'iso-objectif (`iso`) est a mettre en rouge, en pointilles ;
5. faire la capture (*Fichier > Exporter > Graphique en PNG*).

Les fichiers `.ggb` deja construits se trouvent aussi dans ce dossier (sous-dossier `revision/`) (ouvrir
directement avec GeoGebra). Les axes : x = 1re variable, y = 2e variable.

Remarque : dans GeoGebra, `x` et `y` sont toujours les variables des axes,
`&&` est le ET logique (aussi note `∧`) et une inegalite comme
`x+y<=2 && x>=0 && y>=0` colore directement le domaine admissible.

## Prepa 2022 - Green : electricite renouvelable reduite a (x2, x3)

Axes : **x2 [TWh]** (horizontal), **x3 [TWh]** (vertical)

```
R: 0.36x+0.9y>=2.7 && x<=6 && y<=4 && x>=0 && y>=0
a: 0.36x+0.9y=2.7
b: x=6
c: y=4
iso: 200x+400y=1200
S=(0,3)
N=(0,4)
ZoomIn(-0.6, -0.5, 8, 5.2)
```

| Objet | Legende |
|---|---|
| `a` | Renouvelable 0,36 x2 + 0,9 x3 = 2,7 |
| `b` | x2 = 6 (stock P2) |
| `c` | x3 = 4 (stock P3) |
| `iso` | perte 200 x2 + 400 x3 = 1200 (z = 15000) |
| `S` | S (0 ; 3) : x1 = 15 |
| `N` | x3 = 4 : z = 14600 seulement |
| `ZoomIn` | cadrage de la vue |

## Prepa 2024 - Fuel : transport reduit a (a = xXA, b = xXB)

Axes : **a = X->A [L]** (horizontal), **b = X->B [L]** (vertical)

```
R: x<=4500 && y<=3000 && x+y>=3500 && x+y<=7000 && x>=0 && y>=0
a: x+y=3500
b: x+y=7000
c: x=4500
d: y=3000
iso: 3x+y=4500
S=(500,3000)
ZoomIn(-400, -400, 7600, 4200)
```

| Objet | Legende |
|---|---|
| `a` | a + b = 3500 (Y->C >= 0) |
| `b` | a + b = 7000 (X->C >= 0) |
| `c` | a = 4500 (Y->A >= 0) |
| `d` | b = 3000 (Y->B >= 0) |
| `iso` | 3a + b = 4500 (cout 4400) |
| `S` | S (500 ; 3000) |
| `ZoomIn` | cadrage de la vue |

## Prepa 2024 - PL a 3 variables : son dual a 2 variables (y1, y2)

Axes : **y1** (horizontal), **y2** (vertical)

```
R: 2x+y>=3 && 2x+2y>=5 && x+4y>=4 && x>=0 && y>=0
a: 2x+y=3
b: 2x+2y=5
c: x+4y=4
iso: 3x+5y=8.5
S=(2,0.5)
P=(0.5,2)
ZoomIn(-0.5, -0.5, 6, 4.2)
```

| Objet | Legende |
|---|---|
| `a` | 2y1 + y2 = 3 (x1) |
| `b` | 2y1 + 2y2 = 5 (x2) |
| `c` | y1 + 4y2 = 4 (x3) |
| `iso` | w = 3y1 + 5y2 = 8,5 |
| `S` | S (2 ; 0,5) |
| `P` | (0,5 ; 2) : w = 11,5 |
| `ZoomIn` | cadrage de la vue |

## Prepa 2024 - max x + y sur le cercle (x-1)^2 + (y-1)^2 = 1

Axes : **x** (horizontal), **y** (vertical)

```
cer: (x-1)^2+(y-1)^2=1
n1: x+y=2
iso: x+y=2+sqrt(2)
S=(1+sqrt(2)/2,1+sqrt(2)/2)
C=(1,1)
ZoomIn(-0.5, -0.5, 3.8, 3.8)
```

| Objet | Legende |
|---|---|
| `cer` | contrainte : cercle de centre (1 ; 1), rayon 1 |
| `n1` | x + y = 2 |
| `iso` | x + y = 2 + racine(2) (tangente) |
| `S` | S (1,71 ; 1,71) |
| `C` | centre |
| `ZoomIn` | cadrage de la vue |

## Prepa 2024 - Profit agricole P(x, y) et terre x + y = 500

Axes : **x [acres]** (horizontal), **y [acres]** (vertical)

```
R: x+y<=500 && x>=0 && y>=0
a: x+y=500
p1: 600x+800y-x^2-2y^2-2x*y=60000
p2: 600x+800y-x^2-2y^2-2x*y=95000
S=(200,100)
T=(400,100)
ZoomIn(-30, -30, 560, 420)
```

| Objet | Legende |
|---|---|
| `a` | x + y = 500 (toute la terre) |
| `p1` | P = 60000 |
| `p2` | P = 95000 |
| `S` | max libre (200 ; 100) : P = 100000 |
| `T` | tout planter (400 ; 100) : P = 60000 |
| `ZoomIn` | cadrage de la vue |

## Prepa 2024 - Profit de production sous x + y = 20

Axes : **x [articles]** (horizontal), **y [articles]** (vertical)

```
a: x+y=20
p1: 3x+3y-5x^2-5y^2+2x*y+1000=0
p2: 3x+3y-5x^2-5y^2+2x*y+1000=260
S=(10,10)
ZoomIn(-1, -1, 22, 22)
```

| Objet | Legende |
|---|---|
| `a` | x + y = 20 (plein regime) |
| `p1` | profit = 0 |
| `p2` | profit = 260 (tangente) |
| `S` | S (10 ; 10) |
| `ZoomIn` | cadrage de la vue |

## Prepa 2022 - Poutre : max x y^2 sous x^2 + y^2 = 4 r^2 (r = 1)

Axes : **x = largeur** (horizontal), **y = hauteur** (vertical)

```
cer: x^2+y^2=4
n1: x*y^2=2
n2: x*y^2=16/(3*sqrt(3))
S=(2/sqrt(3),2*sqrt(2/3))
ZoomIn(-0.3, -0.3, 2.6, 2.4)
```

| Objet | Legende |
|---|---|
| `cer` | diagonale = 2r (r = 1) |
| `n1` | x y^2 = 2 |
| `n2` | x y^2 = 3,08 (tangente) |
| `S` | S (1,155 ; 1,633) |
| `ZoomIn` | cadrage de la vue |

## Prepa 2022 - Reseau : pertes 2 IH^2 + IC^2 sous IH + IC = 250

Axes : **IH [A]** (horizontal), **IC [A]** (vertical)

```
a: x+y=250
n1: 2x^2+y^2=70000
n2: 2x^2+y^2=125000/3
S=(250/3,500/3)
ZoomIn(-15, -15, 290, 290)
```

| Objet | Legende |
|---|---|
| `a` | IH + IC = 250 (loi des noeuds) |
| `n1` | pertes = 70 kW |
| `n2` | pertes = 41,7 kW (tangente) |
| `S` | S (83,3 ; 166,7) |
| `ZoomIn` | cadrage de la vue |

## Methodes - exemple PL graphique : max 5x + 4y

Axes : **x** (horizontal), **y** (vertical)

```
R: 6x+4y<=24 && x+2y<=6 && -x+y<=1 && y<=2 && x>=0 && y>=0
a: 6x+4y=24
b: x+2y=6
c: -x+y=1
d: y=2
iso: 5x+4y=21
S=(3,1.5)
ZoomIn(-0.5, -0.5, 7, 4.5)
```

| Objet | Legende |
|---|---|
| `a` | 6x + 4y = 24 |
| `b` | x + 2y = 6 |
| `c` | -x + y = 1 |
| `d` | y = 2 |
| `iso` | z = 21 |
| `S` | S (3 ; 1,5) |
| `ZoomIn` | cadrage de la vue |

## Methodes - chemin du simplexe sur max 3x + 5y

Axes : **x** (horizontal), **y** (vertical)

```
R: x<=4 && 2y<=12 && 3x+2y<=18 && x>=0 && y>=0
a: x=4
b: y=6
c: 3x+2y=18
u=Vector((0,0),(0,6))
v=Vector((0,6),(2,6))
O=(0,0)
P=(0,6)
iso: 3x+5y=36
S=(2,6)
ZoomIn(-0.6, -0.6, 7, 9.5)
```

| Objet | Legende |
|---|---|
| `a` | x = 4 (s1 = 0) |
| `b` | 2y = 12 (s2 = 0) |
| `c` | 3x + 2y = 18 (s3 = 0) |
| `u` | iteration 1 : y entre |
| `v` | iteration 2 : x entre |
| `O` | tableau 0 : (0 ; 0), z = 0 |
| `P` | tableau 1 : (0 ; 6), z = 30 |
| `iso` | z = 36 |
| `S` | tableau 2 : (2 ; 6), z = 36 |
| `ZoomIn` | cadrage de la vue |

## Methodes - exemple dualite, primal max 3x + 2y

Axes : **x** (horizontal), **y** (vertical)

```
R: x+y<=4 && x+3y<=6 && x<=3.5 && x>=0 && y>=0
a: x+y=4
b: x+3y=6
c: x=3.5
iso: 3x+2y=11.5
S=(3.5,0.5)
ZoomIn(-0.5, -0.5, 6.5, 4.5)
```

| Objet | Legende |
|---|---|
| `a` | x + y = 4 (y1) |
| `b` | x + 3y = 6 (y2) |
| `c` | x = 3,5 (y3) |
| `iso` | z = 11,5 |
| `S` | S (3,5 ; 0,5) |
| `ZoomIn` | cadrage de la vue |

## Methodes - exemple nombres entiers : max 5x + 4y

Axes : **x** (horizontal), **y** (vertical)

```
R: 6x+4y<=24 && x+2y<=6 && x>=0 && y>=0
a: 6x+4y=24
b: x+2y=6
E=Sequence(Sequence((i,j),i,0,6),j,0,4)
C=(3,1.5)
iso: 5x+4y=20
S=(4,0)
ZoomIn(-0.5, -0.5, 6.5, 4.5)
```

| Objet | Legende |
|---|---|
| `a` | 6x + 4y = 24 |
| `b` | x + 2y = 6 |
| `C` | relaxation (3 ; 1,5) : z = 21 |
| `iso` | z = 20 |
| `S` | optimum entier (4 ; 0) |
| `ZoomIn` | cadrage de la vue |

## Methodes - boite ouverte : min x^2 + 4xh sous x^2 h = 32

Axes : **x (cote)** (horizontal), **h (hauteur)** (vertical)

```
g: x^2*y=32
n1: x^2+4x*y=60
n2: x^2+4x*y=48
S=(4,2)
ZoomIn(-0.5, -0.5, 9, 6)
```

| Objet | Legende |
|---|---|
| `g` | contrainte x^2 h = 32 |
| `n1` | S = 60 |
| `n2` | S = 48 (tangente) |
| `S` | S (4 ; 2) |
| `ZoomIn` | cadrage de la vue |

## Methodes - contrainte d inegalite : min (x-4)^2 + (y-3)^2 sous x + y <= 5

Axes : **x** (horizontal), **y** (vertical)

```
R: x+y<=5 && x>=0 && y>=0
a: x+y=5
n: (x-4)^2+(y-3)^2=2
L=(4,3)
S=(3,2)
ZoomIn(-0.5, -0.5, 6.5, 5)
```

| Objet | Legende |
|---|---|
| `a` | x + y = 5 |
| `n` | f = 2 (tangente) |
| `L` | optimum libre (4 ; 3), interdit |
| `S` | S (3 ; 2) |
| `ZoomIn` | cadrage de la vue |
