# Saisie GeoGebra des exercices a deux variables

Ouvrir **GeoGebra Classique**, puis pour chaque exercice :

1. *Fichier > Nouveau* ;
2. copier les commandes du bloc, une ligne a la fois, dans la **barre de saisie** ;
3. si une legende est indiquee, clic droit sur l'objet > *Proprietes* > *Legende*,
   et choisir *Afficher l'etiquette : Legende* ;
4. la droite d'iso-objectif (`iso`) est a mettre en rouge, en pointilles ;
5. faire la capture (*Fichier > Exporter > Graphique en PNG*).

Les fichiers `.ggb` deja construits se trouvent aussi dans ce dossier (ouvrir
directement avec GeoGebra). Les axes : x = 1re variable, y = 2e variable.

Remarque : dans GeoGebra, `x` et `y` sont toujours les variables des axes,
`&&` est le ET logique (aussi note `∧`) et une inegalite comme
`x+y<=2 && x>=0 && y>=0` colore directement le domaine admissible.

## PL1 - Fonderie (T, C)

Axes : **T [t]** (horizontal), **C [t]** (vertical)

```
R: 8x+4y<=160 && 4x+6y<=120 && x<=34 && y<=14 && x>=0 && y>=0
a: 8x+4y=160
b: 4x+6y=120
c: x=34
d: y=14
iso: 1000x+1200y=27000
S=(15,10)
ZoomIn(-2, -2, 38, 32)
```

| Objet | Legende |
|---|---|
| `a` | Polissage 8T+4C=160 |
| `b` | Peinture 4T+6C=120 |
| `c` | T=34 |
| `d` | C=14 |
| `iso` | z = 27000 |
| `S` | S (15 ; 10) |
| `ZoomIn` | cadrage de la vue |

## PL3 - min 3x1 + 4x2

Axes : **x1** (horizontal), **x2** (vertical)

```
R: x+y>=9 && x-y<=9 && x+3y>=17 && x>=3 && y<=10 && y>=0
a: x+y=9
b: x-y=9
c: x+3y=17
d: x=3
e: y=10
iso: 3x+4y=31
S=(5,4)
ZoomIn(-1, -1, 22, 12)
```

| Objet | Legende |
|---|---|
| `a` | x1+x2=9 |
| `b` | x1-x2=9 |
| `c` | x1+3x2=17 |
| `d` | x1=3 |
| `e` | x2=10 |
| `iso` | z = 31 |
| `S` | S (5 ; 4) |
| `ZoomIn` | cadrage de la vue |

## PL5 - Circuits integres

Axes : **x1** (horizontal), **x2** (vertical)

```
R: 10x+5y<=50 && 5x+5y<=35 && 5x+15y<=80 && x>=0 && y>=0
a: 10x+5y=50
b: 5x+5y=35
c: 5x+15y=80
iso: 100x+80y=620
S=(3,4)
ZoomIn(-0.5, -0.5, 9, 11)
```

| Objet | Legende |
|---|---|
| `a` | Machine A |
| `b` | Machine B |
| `c` | Machine C |
| `iso` | z = 620 |
| `S` | S (3 ; 4) |
| `ZoomIn` | cadrage de la vue |

## PL6 - Produits A et B

Axes : **A** (horizontal), **B** (vertical)

```
R: 300x+400y<=240000 && 10x+5y<=5600 && x<=480 && y<=480 && x>=0 && y>=0
a: 300x+400y=240000
b: 10x+5y=5600
c: x=480
d: y=480
iso: 160x+240y=140800
S=(160,480)
ZoomIn(-30, -30, 850, 700)
```

| Objet | Legende |
|---|---|
| `a` | Budget |
| `b` | Main-d'oeuvre |
| `c` | Ventes A |
| `d` | Ventes B |
| `iso` | z = 140800 |
| `S` | S (160 ; 480) |
| `ZoomIn` | cadrage de la vue |

## PL7 - Mobilier de bibliotheque

Axes : **A** (horizontal), **B** (vertical)

```
R: 110x+220y>=4400 && 100x+100y>=2600 && x<=24 && y<=16 && x>=0 && y>=0
a: 110x+220y=4400
b: 100x+100y=2600
c: x=24
d: y=16
iso: 400x+600y=13200
S=(12,14)
ZoomIn(-1, -1, 44, 30)
```

| Objet | Legende |
|---|---|
| `a` | Petit format |
| `b` | Grand format |
| `c` | Fournisseur A |
| `d` | Fournisseur B |
| `iso` | z = 13200 |
| `S` | S (12 ; 14) |
| `ZoomIn` | cadrage de la vue |

## PL8 (a) - Primal max 10x1 + 24x2

Axes : **x1** (horizontal), **x2** (vertical)

```
R: x+y<=2 && x+4y<=4 && 2x+4y<=5 && x>=0 && y>=0
a: x+y=2
b: x+4y=4
c: 2x+4y=5
iso: 10x+24y=28
S=(1,0.75)
ZoomIn(-0.2, -0.2, 2.8, 1.8)
```

| Objet | Legende |
|---|---|
| `a` | x1+x2=2 |
| `b` | x1+4x2=4 |
| `c` | 2x1+4x2=5 |
| `iso` | z = 28 |
| `S` | S (1 ; 0,75) |
| `ZoomIn` | cadrage de la vue |

## PL8 (b) - Primal max 6x1 + 4x2

Axes : **x1** (horizontal), **x2** (vertical)

```
R: 4x+5y<=15 && 0.5x+y>=1 && 4x+y<=12 && 2x+y>=2 && x>=0 && y>=0
a: 4x+5y=15
b: 0.5x+y=1
c: 4x+y=12
d: 2x+y=2
iso: 6x+4y=19.875
S=(2.8125,0.75)
ZoomIn(-0.3, -0.3, 4.6, 3.6)
```

| Objet | Legende |
|---|---|
| `a` | 4x1+5x2=15 |
| `b` | 0,5x1+x2=1 |
| `c` | 4x1+x2=12 |
| `d` | 2x1+x2=2 |
| `iso` | z = 19,875 |
| `S` | S (2,8125 ; 0,75) |
| `ZoomIn` | cadrage de la vue |

## PL9 - Raffinerie (relaxation continue + optimum entier)

Axes : **x1 [baril/j]** (horizontal), **x2 [baril/j]** (vertical)

```
R: 0.8x+0.44y<=24000 && 0.05x+0.1y<=2000 && 0.1x+0.36y<=6000 && x>=0 && y>=0
a: 0.8x+0.44y=24000
b: 0.05x+0.1y=2000
c: 0.1x+0.36y=6000
iso: 8.1x+9.8y=279859.2
S=(26206,6897)
ZoomIn(-1500, -1500, 44000, 24000)
```

| Objet | Legende |
|---|---|
| `a` | Essence |
| `b` | Kerosene |
| `c` | Mazout |
| `iso` | z = 279859,2 |
| `S` | S (26206 ; 6897) |
| `ZoomIn` | cadrage de la vue |

## PL11 - Primal (voitures A et B)

Axes : **x (voitures A)** (horizontal), **y (voitures B)** (vertical)

```
R: x+y<=400 && 2x+y<=600 && x>=0 && y>=0
a: x+y=400
b: 2x+y=600
iso: 16000x+10000y=5200000
S=(200,200)
ZoomIn(-20, -20, 460, 640)
```

| Objet | Legende |
|---|---|
| `a` | Caoutchouc |
| `b` | Acier |
| `iso` | CA = 5 200 000 |
| `S` | S (200 ; 200) |
| `ZoomIn` | cadrage de la vue |

## PL11 - Dual (prix u et v)

Axes : **u [euro]** (horizontal), **v [euro]** (vertical)

```
R: x+2y>=16000 && x+y>=10000 && x>=0 && y>=0 && x<=18500 && y<=12500
a: x+2y=16000
b: x+y=10000
iso: 400x+600y=5200000
S=(4000,6000)
ZoomIn(-600, -600, 18500, 12500)
```

| Objet | Legende |
|---|---|
| `a` | u+2v=16000 (A) |
| `b` | u+v=10000 (B) |
| `iso` | w = 5 200 000 |
| `S` | S (4000 ; 6000) |
| `ZoomIn` | cadrage de la vue |

## PL12 - max 4x1 + 6x2 sur le cercle

Axes : **x1** (horizontal), **x2** (vertical)

```
g: x^2+y^2=13
n1: 4x+6y=18
iso: 4x+6y=26
S0=(2,3)
v=Vector(S0,S0+(4,6)/4)
S=(2,3)
ZoomIn(-0.5, -0.5, 5.5, 5)
```

| Objet | Legende |
|---|---|
| `g` | x1² + x2² = 13 |
| `n1` | z = 18 |
| `iso` | z = 26 (tangente au cercle) |
| `S0` | (point auxiliaire, a masquer) |
| `v` | grad f |
| `S` | S (2 ; 3) |
| `ZoomIn` | cadrage de la vue |

## PL13 - Autoroute (x = PC, y = PB)

Axes : **x = PC [km]** (horizontal), **y = PB [km]** (vertical)

```
g(x)=If(x>=3,sqrt(x^2-9))
e: y=10
n1: 5x-4y=13
iso: 5x-4y=9
S=(5,4)
ZoomIn(-0.5, -0.5, 12.5, 11)
```

| Objet | Legende |
|---|---|
| `g` | x² - y² = 9 |
| `e` | y = 10 (P en A) |
| `n1` | cout = 5,3 M |
| `iso` | cout = 4,9 M (tangente) |
| `S` | S (5 ; 4) |
| `ZoomIn` | cadrage de la vue |

## PL14 - Tremie (x = h, y = k)

Axes : **h [m]** (horizontal), **k [m]** (vertical)

```
g: x+y/3=3/(0.36*pi)
n1: 2*pi*0.6*x+pi*0.6*sqrt(0.36+y^2)=11.2
iso: 2*pi*0.6*x+pi*0.6*sqrt(0.36+y^2)=10.843
S=(2.4737,0.5367)
ZoomIn(1.5, -0.1, 3.1, 1.6)
```

| Objet | Legende |
|---|---|
| `g` | Volume = 3 m³ |
| `n1` | S = 11,2 m² |
| `iso` | S = 10,843 m² |
| `S` | S (2,474 ; 0,537) |
| `ZoomIn` | cadrage de la vue |

## PL15 - Reacteur (x = R, y = H)

Axes : **R [m]** (horizontal), **H [m]** (vertical)

```
g(x)=If(x>0,(100000-2/3*pi*x^3)/(pi*x^2))
f(x)=If(x>0,(11223.31-3*pi*x^2)/(2*pi*x))
h(x)=If(x>0,(13000-3*pi*x^2)/(2*pi*x))
S=(26.7301,26.7301)
ZoomIn(10, -5, 42, 70)
```

| Objet | Legende |
|---|---|
| `g` | Volume = 100 000 m³ |
| `f` | S = 11 223 m² |
| `h` | S = 13 000 m² |
| `S` | S (26,73 ; 26,73) |
| `ZoomIn` | cadrage de la vue |

## PL16 - Generateurs

Axes : **x** (horizontal), **y** (vertical)

```
g: x+y=19
f(x)=If(x>-1,14*sqrt(7/(1+x))-1)
h(x)=If(x>-1,exp((13-2*ln(1+x))/4)-1)
S=(6,13)
ZoomIn(-1, -1, 21, 21)
```

| Objet | Legende |
|---|---|
| `g` | x + y = 19 |
| `f` | E = 14,448 (tangente) |
| `h` | E = 13 |
| `S` | S (6 ; 13) |
| `ZoomIn` | cadrage de la vue |

## PL17 - Canette (x = R, y = H)

Axes : **R [cm]** (horizontal), **H [cm]** (vertical)

```
g(x)=If(x>0,128/(pi*x^2))
f(x)=If(x>0,(140.6008-2*pi*x^2)/(2*pi*x))
h(x)=If(x>0,(160-2*pi*x^2)/(2*pi*x))
S=(2.7311,5.4623)
ZoomIn(-0.5, -0.5, 8, 13)
```

| Objet | Legende |
|---|---|
| `g` | Volume = 128 cm³ |
| `f` | S = 140,6 cm² |
| `h` | S = 160 cm² |
| `S` | S (2,73 ; 5,46) |
| `ZoomIn` | cadrage de la vue |

## PL18 - Parallelepipede reduit a (y, z) avec x = 2y (x = y, y = z)

Axes : **y [cm]** (horizontal), **z [cm]** (vertical)

```
g(x)=If(x>0,(2700-4x^2)/(6x))
f(x)=If(x>0,4500/x^2)
h(x)=If(x>0,3000/x^2)
S=(15,20)
ZoomIn(-1, -2, 30, 45)
```

| Objet | Legende |
|---|---|
| `g` | Surface = 2700 cm² (x = 2y) |
| `f` | V = 9000 cm³ (tangente) |
| `h` | V = 6000 cm³ |
| `S` | S (15 ; 20) |
| `ZoomIn` | cadrage de la vue |

## PL19 - Antenne

Axes : **x [km]** (horizontal), **y [km]** (vertical)

```
D1: (x+5)^2+(y-10)^2<=25
D2: (x-5)^2+y^2<=25
n1: 200sqrt((x-5)^2+(y-10)^2)+150sqrt((x-10)^2+(y-5)^2)+200sqrt(x^2+(y-12)^2)+500sqrt((x-12)^2+y^2)=7000
n2: 200sqrt((x-5)^2+(y-10)^2)+150sqrt((x-10)^2+(y-5)^2)+200sqrt(x^2+(y-12)^2)+500sqrt((x-12)^2+y^2)=8500
C1=(5,10)
C2=(10,5)
C3=(0,12)
C4=(12,0)
E1=(-5,10)
E2=(5,0)
S=(9.7877,3.8457)
s1=Segment(S,C1)
s2=Segment(S,C2)
s3=Segment(S,C3)
s4=Segment(S,C4)
ZoomIn(-11, -2, 16, 16)
```

| Objet | Legende |
|---|---|
| `n1` | cout = 7000 |
| `n2` | cout = 8500 |
| `C1` | Client 1 (200 h) |
| `C2` | Client 2 (150 h) |
| `C3` | Client 3 (200 h) |
| `C4` | Client 4 (500 h) |
| `E1` | Antenne existante |
| `E2` | Antenne existante |
| `S` | S (9,79 ; 3,85) |
| `ZoomIn` | cadrage de la vue |
