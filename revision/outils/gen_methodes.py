"""Exemples et exercices d'entraînement du document 3 (méthodes) : génère les graphes et
calcule les solutions (rien n'est inventé : tout sort du calcul ci-dessous)."""
import os, sys, itertools
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen
from fractions import Fraction as Fr

# ---------------------------------------------------------------- exemple PERT
D = {'A':3,'B':2,'C':4,'D':2,'E':3,'F':1}
P = {'C':'A','D':'AB','E':'C','F':'CD'}
gen.pert_bundle('mpert', D, P,
    [(1,0,0),(2,1.3,0.9),(3,1.3,-0.9),(4,2.6,0.9),(5,3.4,-0.3),(6,4.6,0)],
    [('A',1,2),('B',1,3),('*1',2,3),('C',2,4),('*2',4,5),('D',3,5),('E',4,6),('F',5,6)])

# graphe AOA « vide » (structure seule, avant le calcul des dates) pour l'étape de construction
import re
g, _, _ = gen.aoa_tikz([(1,0,0),(2,1.3,0.9),(3,1.3,-0.9),(4,2.6,0.9),(5,3.4,-0.3),(6,4.6,0)],
    [('A',1,2),('B',1,3),('*1',2,3),('C',2,4),('*2',4,5),('D',3,5),('E',4,6),('F',5,6)], D)
g = re.sub(r'(\\jalon\{n\d+\}\{[^}]*\}\{\d+\})\{\d+\}\{\d+\}', r'\1{}{}', g)
g = g.replace(',crit]', ']')
gen.write('mpert_aoa_vide.tex', g)

# ---------------------------------------------------------------- exemple PERT-COST
NC = [(1,0,0),(2,1.4,0.9),(3,1.4,-0.9),(4,2.8,0)]; AC = [('A',1,2),('C',2,4),('B',1,3),('D',3,4)]
gen.cost_bundle('mcost', {'A':5,'B':4,'C':3,'D':3}, {'A':3,'B':2,'C':2,'D':1}, {'C':'A','D':'B'},
    {'A':30,'B':25,'C':50,'D':20}, 60, NC, AC)
_, logc = gen.cpm({'A':5,'B':4,'C':3,'D':3}, {'A':3,'B':2,'C':2,'D':1}, {'C':'A','D':'B'}, {'A':30,'B':25,'C':50,'D':20}, 60)
for k, e in enumerate(logc):  # un graphe par boucle, comme dans le corrigé COST90
    g, _, _ = gen.aoa_tikz(NC, AC, e['d'], 0.9); gen.write(f'mcost_etat{k}.tex', g)
print('etats', [(e['T'], e['d']) for e in logc])

# ---------------------------------------------------------------- exercices d'entraînement (solutions)
def show(*a): print(*a)
# E1 PERT
D1 = {'A':2,'B':4,'C':3,'D':2,'E':5,'F':3,'G':2}; P1 = {'C':'A','D':'AB','E':'C','F':'D','G':'EF'}
T, rows = gen.pert(D1, P1); show('E1 T', T, [k for k, v in rows.items() if v[4] == 0], {k: v[4] for k, v in rows.items()})
# E2 PERT-COST
D2 = {'A':6,'B':5,'C':4,'D':3}; A2 = {'A':4,'B':3,'C':3,'D':2}; P2 = {'C':'A','D':'B'}
b2 = {'A':40,'B':30,'C':70,'D':20}
d, log = gen.cpm(D2, A2, P2, b2, 50); Tf = max(sum(d[t] for t in p) for p in gen.paths(D2, P2))
show('E2', d, Tf, gen.direct_delta(d, D2, b2), gen.exact(D2, A2, P2, b2, 50), [(e['T'], e['best']) for e in log])
# E3 PL graphique : max 2x+3y ; x+y<=6 ; x+3y<=12 ; 2x+y<=10
best = None
for x2 in range(0, 1300):
    pass
import itertools as it
V = []
cons = [(1,1,6),(1,3,12),(2,1,10),(-1,0,0),(0,-1,0)]
for (a1,b1,c1),(a2,b2_,c2) in it.combinations(cons, 2):
    det = a1*b2_ - a2*b1
    if det == 0: continue
    x = Fr(c1*b2_ - c2*b1, det); y = Fr(a1*c2 - a2*c1, det)
    if all(a*x + b*y <= c for a, b, c in cons): V.append((x, y, 2*x + 3*y))
show('E3', sorted(set(V), key=lambda v: -v[2]))
# E4 dual 3D : max 4x1+6x2+5x3 ; x1+2x2+x3<=8 ; 2x1+x2+3x3<=9
bestp = None
for x1 in [Fr(i, 4) for i in range(0, 41)]:
    for x2 in [Fr(i, 4) for i in range(0, 41)]:
        for x3 in [Fr(i, 4) for i in range(0, 41)]:
            if x1 + 2*x2 + x3 <= 8 and 2*x1 + x2 + 3*x3 <= 9:
                z = 4*x1 + 6*x2 + 5*x3
                if bestp is None or z > bestp[0]: bestp = (z, x1, x2, x3)
show('E4 primal (grille 1/4)', bestp)
cons = [(1,2,4),(2,1,6),(1,3,5)]  # duales >=
V = []
allc = [(-a,-b,-c) for a,b,c in cons] + [(-1,0,0),(0,-1,0)]
for (a1,b1,c1),(a2,b2_,c2) in it.combinations(allc, 2):
    det = a1*b2_ - a2*b1
    if det == 0: continue
    x = Fr(c1*b2_ - c2*b1, det); y = Fr(a1*c2 - a2*c1, det)
    if all(a*x + b*y <= c for a, b, c in allc): V.append((x, y, 8*x + 9*y))
show('E4 dual sommets', sorted(set(V), key=lambda v: v[2]))
# E5 transport 2x3 : offres S1 40, S2 30 ; demandes 20, 25, 25 ; couts [[5,3,6],[4,7,2]]
c = [[5,3,6],[4,7,2]]; best = None
for a in range(0, 21):
    for b in range(0, 26):
        x = [[a, b, 40-a-b], [20-a, 25-b, 25-(40-a-b)]]
        if min(min(r) for r in x) < 0: continue
        cost = sum(c[i][j]*x[i][j] for i in range(2) for j in range(3))
        if best is None or cost < best[0]: best = (cost, x)
show('E5', best)
# E6-E8 : Lagrange (formules fermées, vérifiées numériquement)
best = max(((x*(20 - x)/2, x) for x in [i/100 for i in range(0, 2001)]))
show('E6 max xy, x+2y=20', best)
import math
V = 1000.0
best = min(((math.pi*r*r + 2*V/r, r) for r in [i/1000 for i in range(1000, 20000)]))
show('E7 cylindre ouvert V=1000', best, 'h=', V/(math.pi*best[1]**2))
best = min((((x-4)**2 + (y-3)**2, x, y) for x in [i/100 for i in range(0, 401)] for y in [i/100 for i in range(0, 401)] if x + y <= 5))
show('E8 min (x-4)^2+(y-3)^2, x+y<=5', best)
# exemple PLNE
best = max(((5*x + 4*y, x, y) for x in range(0, 10) for y in range(0, 10) if 6*x + 4*y <= 24 and x + 2*y <= 6))
show('PLNE', best)
