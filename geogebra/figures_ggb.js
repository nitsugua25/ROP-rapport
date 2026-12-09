// Definition des graphes GeoGebra des exercices a 2 variables.
// Chaque objet : name, axes (etiquettes), zoom [xmin, ymin, xmax, ymax],
// objs : liste de { cmd, cap?, col?, w?, dash?, fill?, pt? }.
// Les commandes sont des commandes GeoGebra (saisie algebrique).

const BLEU = [31, 90, 166], VERT = [40, 140, 80], ORANGE = [220, 120, 20],
      VIOLET = [130, 60, 160], GRIS = [90, 90, 90], ROUGE = [200, 30, 30],
      CYAN = [0, 140, 160], REGION = [70, 130, 200];

const L = (cmd, cap, col) => ({ cmd, cap, col, w: 4 });
const iso = (cmd, cap) => ({ cmd, cap, col: ROUGE, w: 4, dash: true });
const region = (cmd) => ({ cmd, col: REGION, fill: 0.25, w: 0 });
const opt = (cmd, cap) => ({ cmd, cap, col: ROUGE, pt: true });
const at = (o, x, y) => Object.assign(o, { at: [x, y] });

module.exports = [
  {
    name: 'PL1', axes: ['T [t]', 'C [t]'], zoom: [-2, -2, 38, 32],
    objs: [
      region('R: 8x+4y<=160 && 4x+6y<=120 && x<=34 && y<=14 && x>=0 && y>=0'),
      L('a: 8x+4y=160', 'Polissage 8T+4C=160', BLEU),
      L('b: 4x+6y=120', 'Peinture 4T+6C=120', VERT),
      L('c: x=34', 'T=34', GRIS),
      L('d: y=14', 'C=14', VIOLET),
      iso('iso: 1000x+1200y=27000', 'z = 27000'),
      opt('S=(15,10)', 'S (15 ; 10)'),
    ],
  },
  {
    name: 'PL3', axes: ['x1', 'x2'], zoom: [-1, -1, 22, 12],
    objs: [
      region('R: x+y>=9 && x-y<=9 && x+3y>=17 && x>=3 && y<=10 && y>=0'),
      L('a: x+y=9', 'x1+x2=9', BLEU),
      L('b: x-y=9', 'x1-x2=9', VERT),
      L('c: x+3y=17', 'x1+3x2=17', VIOLET),
      L('d: x=3', 'x1=3', GRIS),
      at(L('e: y=10', 'x2=10', ORANGE), 12, 10.3),
      iso('iso: 3x+4y=31', 'z = 31'),
      opt('S=(5,4)', 'S (5 ; 4)'),
    ],
  },
  {
    name: 'PL5', axes: ['x1', 'x2'], zoom: [-0.5, -0.5, 9, 11],
    objs: [
      region('R: 10x+5y<=50 && 5x+5y<=35 && 5x+15y<=80 && x>=0 && y>=0'),
      L('a: 10x+5y=50', 'Machine A', BLEU),
      L('b: 5x+5y=35', 'Machine B', VERT),
      L('c: 5x+15y=80', 'Machine C', VIOLET),
      iso('iso: 100x+80y=620', 'z = 620'),
      opt('S=(3,4)', 'S (3 ; 4)'),
    ],
  },
  {
    name: 'PL6', axes: ['A', 'B'], zoom: [-30, -30, 850, 700],
    objs: [
      region('R: 300x+400y<=240000 && 10x+5y<=5600 && x<=480 && y<=480 && x>=0 && y>=0'),
      L('a: 300x+400y=240000', 'Budget', BLEU),
      L('b: 10x+5y=5600', "Main-d'oeuvre", VERT),
      L('c: x=480', 'Ventes A', GRIS),
      L('d: y=480', 'Ventes B', VIOLET),
      iso('iso: 160x+240y=140800', 'z = 140800'),
      opt('S=(160,480)', 'S (160 ; 480)'),
    ],
  },
  {
    name: 'PL7', axes: ['A', 'B'], zoom: [-1, -1, 44, 30],
    objs: [
      region('R: 110x+220y>=4400 && 100x+100y>=2600 && x<=24 && y<=16 && x>=0 && y>=0'),
      L('a: 110x+220y=4400', 'Petit format', BLEU),
      L('b: 100x+100y=2600', 'Grand format', VERT),
      L('c: x=24', 'Fournisseur A', GRIS),
      L('d: y=16', 'Fournisseur B', VIOLET),
      iso('iso: 400x+600y=13200', 'z = 13200'),
      opt('S=(12,14)', 'S (12 ; 14)'),
    ],
  },
  {
    name: 'PL8a', axes: ['x1', 'x2'], zoom: [-0.2, -0.2, 2.8, 1.8],
    objs: [
      region('R: x+y<=2 && x+4y<=4 && 2x+4y<=5 && x>=0 && y>=0'),
      L('a: x+y=2', 'x1+x2=2', BLEU),
      L('b: x+4y=4', 'x1+4x2=4', VERT),
      L('c: 2x+4y=5', '2x1+4x2=5', VIOLET),
      iso('iso: 10x+24y=28', 'z = 28'),
      opt('S=(1,0.75)', 'S (1 ; 0,75)'),
    ],
  },
  {
    name: 'PL8b', axes: ['x1', 'x2'], zoom: [-0.3, -0.3, 4.6, 3.6],
    objs: [
      region('R: 4x+5y<=15 && 0.5x+y>=1 && 4x+y<=12 && 2x+y>=2 && x>=0 && y>=0'),
      L('a: 4x+5y=15', '4x1+5x2=15', BLEU),
      L('b: 0.5x+y=1', '0,5x1+x2=1', VERT),
      L('c: 4x+y=12', '4x1+x2=12', VIOLET),
      L('d: 2x+y=2', '2x1+x2=2', ORANGE),
      iso('iso: 6x+4y=19.875', 'z = 19,875'),
      opt('S=(2.8125,0.75)', 'S (2,8125 ; 0,75)'),
    ],
  },
  {
    name: 'PL9', axes: ['x1 [baril/j]', 'x2 [baril/j]'], zoom: [-1500, -1500, 44000, 24000],
    objs: [
      region('R: 0.8x+0.44y<=24000 && 0.05x+0.1y<=2000 && 0.1x+0.36y<=6000 && x>=0 && y>=0'),
      L('a: 0.8x+0.44y=24000', 'Essence', BLEU),
      L('b: 0.05x+0.1y=2000', 'Kerosene', VERT),
      L('c: 0.1x+0.36y=6000', 'Mazout', VIOLET),
      iso('iso: 8.1x+9.8y=279859.2', 'z = 279859,2'),
      opt('S=(26206,6897)', 'S (26206 ; 6897)'),
    ],
  },
  {
    name: 'PL11p', axes: ['x (voitures A)', 'y (voitures B)'], zoom: [-20, -20, 460, 640],
    objs: [
      region('R: x+y<=400 && 2x+y<=600 && x>=0 && y>=0'),
      L('a: x+y=400', 'Caoutchouc', BLEU),
      L('b: 2x+y=600', 'Acier', VERT),
      iso('iso: 16000x+10000y=5200000', 'CA = 5 200 000'),
      opt('S=(200,200)', 'S (200 ; 200)'),
    ],
  },
  {
    name: 'PL11d', axes: ['u [euro]', 'v [euro]'], zoom: [-600, -600, 18500, 12500],
    objs: [
      region('R: x+2y>=16000 && x+y>=10000 && x>=0 && y>=0 && x<=18500 && y<=12500'),
      L('a: x+2y=16000', 'u+2v=16000 (A)', BLEU),
      L('b: x+y=10000', 'u+v=10000 (B)', VERT),
      iso('iso: 400x+600y=5200000', 'w = 5 200 000'),
      opt('S=(4000,6000)', 'S (4000 ; 6000)'),
    ],
  },
  {
    name: 'PL12', axes: ['x1', 'x2'], zoom: [-0.5, -0.5, 5.5, 5],
    objs: [
      at(L('g: x^2+y^2=13', 'x1² + x2² = 13', BLEU), 3.9, 4.7),
      at({ cmd: 'n1: 4x+6y=18', cap: 'z = 18', col: GRIS, w: 2, dash: true }, 3.9, 4.1),
      at(iso('iso: 4x+6y=26', 'z = 26 (tangente au cercle)'), 3.9, 4.4),
      { cmd: 'v=Vector(S0,S0+(4,6)/4)', cap: 'grad f', col: ORANGE, w: 4, pre: 'S0=(2,3)' },
      opt('S=(2,3)', 'S (2 ; 3)'),
    ],
  },
  {
    name: 'PL13', axes: ['x = PC [km]', 'y = PB [km]'], zoom: [-0.5, -0.5, 12.5, 11],
    objs: [
      at(L('g(x)=If(x>=3,sqrt(x^2-9))', 'x² - y² = 9', BLEU), 0.3, 9.4),
      at(L('e: y=10', 'y = 10 (P en A)', GRIS), 0.3, 10.3),
      at({ cmd: 'n1: 5x-4y=13', cap: 'cout = 5,3 M', col: GRIS, w: 2, dash: true }, 0.3, 7.6),
      at(iso('iso: 5x-4y=9', 'cout = 4,9 M (tangente)'), 0.3, 8.5),
      opt('S=(5,4)', 'S (5 ; 4)'),
    ],
  },
  {
    name: 'PL14', axes: ['h [m]', 'k [m]'], zoom: [1.5, -0.1, 3.1, 1.6],
    objs: [
      at(L('g: x+y/3=3/(0.36*pi)', 'Volume = 3 m³', BLEU), 1.55, 1.52),
      at({ cmd: 'n1: 2*pi*0.6*x+pi*0.6*sqrt(0.36+y^2)=11.2', cap: 'S = 11,2 m²', col: GRIS, w: 2, dash: true }, 1.55, 1.36),
      at(iso('iso: 2*pi*0.6*x+pi*0.6*sqrt(0.36+y^2)=10.843', 'S = 10,843 m²'), 1.55, 1.44),
      opt('S=(2.4737,0.5367)', 'S (2,474 ; 0,537)'),
    ],
  },
  {
    name: 'PL15', axes: ['R [m]', 'H [m]'], zoom: [10, -5, 42, 70],
    objs: [
      at(L('g(x)=If(x>0,(100000-2/3*pi*x^3)/(pi*x^2))', 'Volume = 100 000 m³', BLEU), 11, 65),
      at(iso('f(x)=If(x>0,(11223.31-3*pi*x^2)/(2*pi*x))', 'S = 11 223 m²'), 11, 60),
      at({ cmd: 'h(x)=If(x>0,(13000-3*pi*x^2)/(2*pi*x))', cap: 'S = 13 000 m²', col: GRIS, w: 2, dash: true }, 11, 55),
      opt('S=(26.7301,26.7301)', 'S (26,73 ; 26,73)'),
    ],
  },
  {
    name: 'PL16', axes: ['x', 'y'], zoom: [-1, -1, 21, 21],
    objs: [
      at(L('g: x+y=19', 'x + y = 19', BLEU), 12, 20),
      at(iso('f(x)=If(x>-1,14*sqrt(7/(1+x))-1)', 'E = 14,448 (tangente)'), 12, 19),
      at({ cmd: 'h(x)=If(x>-1,exp((13-2*ln(1+x))/4)-1)', cap: 'E = 13', col: GRIS, w: 2, dash: true }, 12, 18),
      opt('S=(6,13)', 'S (6 ; 13)'),
    ],
  },
  {
    name: 'PL17', axes: ['R [cm]', 'H [cm]'], zoom: [-0.5, -0.5, 8, 13],
    objs: [
      at(L('g(x)=If(x>0,128/(pi*x^2))', 'Volume = 128 cm³', BLEU), 4.5, 12.2),
      at(iso('f(x)=If(x>0,(140.6008-2*pi*x^2)/(2*pi*x))', 'S = 140,6 cm²'), 4.5, 11.5),
      at({ cmd: 'h(x)=If(x>0,(160-2*pi*x^2)/(2*pi*x))', cap: 'S = 160 cm²', col: GRIS, w: 2, dash: true }, 4.5, 10.8),
      opt('S=(2.7311,5.4623)', 'S (2,73 ; 5,46)'),
    ],
  },
  {
    name: 'PL18', axes: ['y [cm]', 'z [cm]'], zoom: [-1, -2, 30, 45],
    objs: [
      at(L('g(x)=If(x>0,(2700-4x^2)/(6x))', 'Surface = 2700 cm² (x = 2y)', BLEU), 16, 43),
      at(iso('f(x)=If(x>0,4500/x^2)', 'V = 9000 cm³ (tangente)'), 16, 40.5),
      at({ cmd: 'h(x)=If(x>0,3000/x^2)', cap: 'V = 6000 cm³', col: GRIS, w: 2, dash: true }, 16, 38),
      opt('S=(15,20)', 'S (15 ; 20)'),
    ],
  },
  {
    name: 'PL19', axes: ['x [km]', 'y [km]'], zoom: [-11, -2, 16, 16],
    objs: [
      { cmd: 'D1: (x+5)^2+(y-10)^2<=25', col: GRIS, fill: 0.3, w: 0 },
      { cmd: 'D2: (x-5)^2+y^2<=25', col: GRIS, fill: 0.3, w: 0 },
      at({ cmd: 'n1: 200sqrt((x-5)^2+(y-10)^2)+150sqrt((x-10)^2+(y-5)^2)+200sqrt(x^2+(y-12)^2)+500sqrt((x-12)^2+y^2)=7000', cap: 'cout = 7000', col: GRIS, w: 2, dash: true }, 12.4, 6.6),
      at({ cmd: 'n2: 200sqrt((x-5)^2+(y-10)^2)+150sqrt((x-10)^2+(y-5)^2)+200sqrt(x^2+(y-12)^2)+500sqrt((x-12)^2+y^2)=8500', cap: 'cout = 8500', col: GRIS, w: 2, dash: true }, 13.3, 9.3),
      at({ cmd: 'C1=(5,10)', cap: 'Client 1 (200 h)', col: BLEU, pt: true }, 3.3, 10.6),
      at({ cmd: 'C2=(10,5)', cap: 'Client 2 (150 h)', col: BLEU, pt: true }, 10.3, 5.3),
      at({ cmd: 'C3=(0,12)', cap: 'Client 3 (200 h)', col: BLEU, pt: true }, 0.3, 12.4),
      at({ cmd: 'C4=(12,0)', cap: 'Client 4 (500 h)', col: BLEU, pt: true }, 11.2, 0.6),
      at({ cmd: 'E1=(-5,10)', cap: 'Antenne existante', col: GRIS, pt: true }, -7.5, 10.5),
      at({ cmd: 'E2=(5,0)', cap: 'Antenne existante', col: GRIS, pt: true }, 2.5, 0.5),
      at(opt('S=(9.7877,3.8457)', 'S (9,79 ; 3,85)'), 6.6, 3.1),
      { cmd: 's1=Segment(S,C1)', col: CYAN, w: 2 },
      { cmd: 's2=Segment(S,C2)', col: CYAN, w: 2 },
      { cmd: 's3=Segment(S,C3)', col: CYAN, w: 2 },
      { cmd: 's4=Segment(S,C4)', col: CYAN, w: 2 },
    ],
  },
];
