// Graphes GeoGebra des documents de revision (exercices de preparation et exemples des methodes).
// Meme format que figures_ggb.js ; title = titre dans le fichier de saisie.
// Generation : node generer.js <node_modules> figures_revision.js ../revision/figures revision
// Saisie     : node exporter_saisie.js figures_revision.js saisie_revision

const BLEU = [31, 90, 166], VERT = [40, 140, 80], ORANGE = [220, 120, 20],
      VIOLET = [130, 60, 160], GRIS = [90, 90, 90], ROUGE = [200, 30, 30],
      CYAN = [0, 140, 160], REGION = [70, 130, 200];

const L = (cmd, cap, col) => ({ cmd, cap, col, w: 4 });
const iso = (cmd, cap) => ({ cmd, cap, col: ROUGE, w: 4, dash: true });
const niv = (cmd, cap) => ({ cmd, cap, col: ORANGE, w: 3, dash: true });
const region = (cmd) => ({ cmd, col: REGION, fill: 0.25, w: 0 });
const opt = (cmd, cap) => ({ cmd, cap, col: ROUGE, pt: true });
const pt = (cmd, cap, col) => ({ cmd, cap, col: col || GRIS, pt: true });
const vec = (cmd, cap) => ({ cmd, cap, col: VERT, w: 6 });
const at = (o, x, y) => Object.assign(o, { at: [x, y] });

module.exports = [
  {
    name: 'GREEN', title: 'Prepa 2022 - Green : electricite renouvelable reduite a (x2, x3)',
    axes: ['x2 [TWh]', 'x3 [TWh]'], zoom: [-0.6, -0.5, 8, 5.2],
    objs: [
      region('R: 0.36x+0.9y>=2.7 && x<=6 && y<=4 && x>=0 && y>=0'),
      at(L('a: 0.36x+0.9y=2.7', 'Renouvelable 0,36 x2 + 0,9 x3 = 2,7', BLEU), 3.4, 1.85),
      at(L('b: x=6', 'x2 = 6 (stock P2)', GRIS), 6.1, 4.8),
      at(L('c: y=4', 'x3 = 4 (stock P3)', VIOLET), 6.2, 4.15),
      at(iso('iso: 200x+400y=1200', 'perte 200 x2 + 400 x3 = 1200 (z = 15000)'), 3.2, 0.55),
      opt('S=(0,3)', 'S (0 ; 3) : x1 = 15'),
      pt('N=(0,4)', 'x3 = 4 : z = 14600 seulement'),
    ],
  },
  {
    name: 'FUEL', title: 'Prepa 2024 - Fuel : transport reduit a (a = xXA, b = xXB)',
    axes: ['a = X->A [L]', 'b = X->B [L]'], zoom: [-400, -400, 7600, 4200],
    objs: [
      region('R: x<=4500 && y<=3000 && x+y>=3500 && x+y<=7000 && x>=0 && y>=0'),
      at(L('a: x+y=3500', 'a + b = 3500 (Y->C >= 0)', BLEU), 2500, 1300),
      at(L('b: x+y=7000', 'a + b = 7000 (X->C >= 0)', VERT), 5600, 1700),
      at(L('c: x=4500', 'a = 4500 (Y->A >= 0)', GRIS), 4600, 3800),
      at(L('d: y=3000', 'b = 3000 (Y->B >= 0)', VIOLET), 5300, 3150),
      at(iso('iso: 3x+y=4500', '3a + b = 4500 (cout 4400)'), 1200, 1500),
      opt('S=(500,3000)', 'S (500 ; 3000)'),
    ],
  },
  {
    name: 'DUAL3D', title: 'Prepa 2024 - PL a 3 variables : son dual a 2 variables (y1, y2)',
    axes: ['y1', 'y2'], zoom: [-0.5, -0.5, 6, 4.2],
    objs: [
      region('R: 2x+y>=3 && 2x+2y>=5 && x+4y>=4 && x>=0 && y>=0'),
      L('a: 2x+y=3', '2y1 + y2 = 3 (x1)', BLEU),
      L('b: 2x+2y=5', '2y1 + 2y2 = 5 (x2)', VERT),
      L('c: x+4y=4', 'y1 + 4y2 = 4 (x3)', VIOLET),
      iso('iso: 3x+5y=8.5', 'w = 3y1 + 5y2 = 8,5'),
      opt('S=(2,0.5)', 'S (2 ; 0,5)'),
      pt('P=(0.5,2)', '(0,5 ; 2) : w = 11,5'),
    ],
  },
  {
    name: 'MAXXY', title: 'Prepa 2024 - max x + y sur le cercle (x-1)^2 + (y-1)^2 = 1',
    axes: ['x', 'y'], zoom: [-0.5, -0.5, 3.8, 3.8],
    objs: [
      L('cer: (x-1)^2+(y-1)^2=1', 'contrainte : cercle de centre (1 ; 1), rayon 1', BLEU),
      niv('n1: x+y=2', 'x + y = 2'),
      iso('iso: x+y=2+sqrt(2)', 'x + y = 2 + racine(2) (tangente)'),
      opt('S=(1+sqrt(2)/2,1+sqrt(2)/2)', 'S (1,71 ; 1,71)'),
      pt('C=(1,1)', 'centre'),
    ],
  },
  {
    name: 'AGRI', title: 'Prepa 2024 - Profit agricole P(x, y) et terre x + y = 500',
    axes: ['x [acres]', 'y [acres]'], zoom: [-30, -30, 560, 420],
    objs: [
      region('R: x+y<=500 && x>=0 && y>=0'),
      L('a: x+y=500', 'x + y = 500 (toute la terre)', BLEU),
      niv('p1: 600x+800y-x^2-2y^2-2x*y=60000', 'P = 60000'),
      iso('p2: 600x+800y-x^2-2y^2-2x*y=95000', 'P = 95000'),
      opt('S=(200,100)', 'max libre (200 ; 100) : P = 100000'),
      pt('T=(400,100)', 'tout planter (400 ; 100) : P = 60000', ORANGE),
    ],
  },
  {
    name: 'PROFIT', title: 'Prepa 2024 - Profit de production sous x + y = 20',
    axes: ['x [articles]', 'y [articles]'], zoom: [-1, -1, 22, 22],
    objs: [
      L('a: x+y=20', 'x + y = 20 (plein regime)', BLEU),
      niv('p1: 3x+3y-5x^2-5y^2+2x*y+1000=0', 'profit = 0'),
      iso('p2: 3x+3y-5x^2-5y^2+2x*y+1000=260', 'profit = 260 (tangente)'),
      opt('S=(10,10)', 'S (10 ; 10)'),
    ],
  },
  {
    name: 'RDM', title: 'Prepa 2022 - Poutre : max x y^2 sous x^2 + y^2 = 4 r^2 (r = 1)',
    axes: ['x = largeur', 'y = hauteur'], zoom: [-0.3, -0.3, 2.6, 2.4],
    objs: [
      L('cer: x^2+y^2=4', 'diagonale = 2r (r = 1)', BLEU),
      niv('n1: x*y^2=2', 'x y^2 = 2'),
      iso('n2: x*y^2=16/(3*sqrt(3))', 'x y^2 = 3,08 (tangente)'),
      opt('S=(2/sqrt(3),2*sqrt(2/3))', 'S (1,155 ; 1,633)'),
    ],
  },
  {
    name: 'RESEAU', title: 'Prepa 2022 - Reseau : pertes 2 IH^2 + IC^2 sous IH + IC = 250',
    axes: ['IH [A]', 'IC [A]'], zoom: [-15, -15, 290, 290],
    objs: [
      L('a: x+y=250', 'IH + IC = 250 (loi des noeuds)', BLEU),
      niv('n1: 2x^2+y^2=70000', 'pertes = 70 kW'),
      iso('n2: 2x^2+y^2=125000/3', 'pertes = 41,7 kW (tangente)'),
      opt('S=(250/3,500/3)', 'S (83,3 ; 166,7)'),
    ],
  },
  // ------------------------------------------------ exemples du document 3 (methodes)
  {
    name: 'M_PL', title: 'Methodes - exemple PL graphique : max 5x + 4y',
    axes: ['x', 'y'], zoom: [-0.5, -0.5, 7, 4.5],
    objs: [
      region('R: 6x+4y<=24 && x+2y<=6 && -x+y<=1 && y<=2 && x>=0 && y>=0'),
      L('a: 6x+4y=24', '6x + 4y = 24', BLEU),
      L('b: x+2y=6', 'x + 2y = 6', VERT),
      L('c: -x+y=1', '-x + y = 1', GRIS),
      L('d: y=2', 'y = 2', VIOLET),
      iso('iso: 5x+4y=21', 'z = 21'),
      opt('S=(3,1.5)', 'S (3 ; 1,5)'),
    ],
  },
  {
    name: 'M_SIMPLEXE', title: 'Methodes - chemin du simplexe sur max 3x + 5y',
    axes: ['x', 'y'], zoom: [-0.6, -0.6, 7, 9.5],
    objs: [
      region('R: x<=4 && 2y<=12 && 3x+2y<=18 && x>=0 && y>=0'),
      L('a: x=4', 'x = 4 (s1 = 0)', GRIS),
      L('b: y=6', '2y = 12 (s2 = 0)', VIOLET),
      L('c: 3x+2y=18', '3x + 2y = 18 (s3 = 0)', BLEU),
      vec('u=Vector((0,0),(0,6))', 'iteration 1 : y entre'),
      vec('v=Vector((0,6),(2,6))', 'iteration 2 : x entre'),
      pt('O=(0,0)', 'tableau 0 : (0 ; 0), z = 0'),
      pt('P=(0,6)', 'tableau 1 : (0 ; 6), z = 30'),
      iso('iso: 3x+5y=36', 'z = 36'),
      opt('S=(2,6)', 'tableau 2 : (2 ; 6), z = 36'),
    ],
  },
  {
    name: 'M_DUAL_P', title: 'Methodes - exemple dualite, primal max 3x + 2y',
    axes: ['x', 'y'], zoom: [-0.5, -0.5, 6.5, 4.5],
    objs: [
      region('R: x+y<=4 && x+3y<=6 && x<=3.5 && x>=0 && y>=0'),
      L('a: x+y=4', 'x + y = 4 (y1)', BLEU),
      L('b: x+3y=6', 'x + 3y = 6 (y2)', VERT),
      L('c: x=3.5', 'x = 3,5 (y3)', GRIS),
      iso('iso: 3x+2y=11.5', 'z = 11,5'),
      opt('S=(3.5,0.5)', 'S (3,5 ; 0,5)'),
    ],
  },
  {
    name: 'M_PLNE', title: 'Methodes - exemple nombres entiers : max 5x + 4y',
    axes: ['x', 'y'], zoom: [-0.5, -0.5, 6.5, 4.5],
    objs: [
      region('R: 6x+4y<=24 && x+2y<=6 && x>=0 && y>=0'),
      L('a: 6x+4y=24', '6x + 4y = 24', BLEU),
      L('b: x+2y=6', 'x + 2y = 6', VERT),
      { cmd: 'E=Sequence(Sequence((i,j),i,0,6),j,0,4)', col: GRIS },
      pt('C=(3,1.5)', 'relaxation (3 ; 1,5) : z = 21', ORANGE),
      iso('iso: 5x+4y=20', 'z = 20'),
      opt('S=(4,0)', 'optimum entier (4 ; 0)'),
    ],
  },
  {
    name: 'M_LAGRANGE', title: 'Methodes - boite ouverte : min x^2 + 4xh sous x^2 h = 32',
    axes: ['x (cote)', 'h (hauteur)'], zoom: [-0.5, -0.5, 9, 6],
    objs: [
      L('g: x^2*y=32', 'contrainte x^2 h = 32', BLEU),
      niv('n1: x^2+4x*y=60', 'S = 60'),
      iso('n2: x^2+4x*y=48', 'S = 48 (tangente)'),
      opt('S=(4,2)', 'S (4 ; 2)'),
    ],
  },
  {
    name: 'M_INEG', title: 'Methodes - contrainte d inegalite : min (x-4)^2 + (y-3)^2 sous x + y <= 5',
    axes: ['x', 'y'], zoom: [-0.5, -0.5, 6.5, 5],
    objs: [
      region('R: x+y<=5 && x>=0 && y>=0'),
      L('a: x+y=5', 'x + y = 5', BLEU),
      iso('n: (x-4)^2+(y-3)^2=2', 'f = 2 (tangente)'),
      pt('L=(4,3)', 'optimum libre (4 ; 3), interdit', ORANGE),
      opt('S=(3,2)', 'S (3 ; 2)'),
    ],
  },
];

