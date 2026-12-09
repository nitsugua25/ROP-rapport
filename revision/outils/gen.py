"""Génère les morceaux LaTeX (graphes PERT, tableaux, Gantt, boucles CPM) des documents de révision.
Usage : python -I gen.py   (écrit dans ../gen/)"""
import os, sys, itertools, re
sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'gen')
os.makedirs(OUT, exist_ok=True)

def fr(v):
    """nombre au format français"""
    if isinstance(v, float) and abs(v - round(v)) < 1e-9: v = int(round(v))
    s = f'{round(v, 6):g}' if isinstance(v, float) else str(v)
    return s.replace('.', '{,}')

# ---------------------------------------------------------------- PERT de base
def pert(D, P):
    T = list(D); es = {}
    def ES(t):
        if t not in es: es[t] = max([ES(p) + D[p] for p in P.get(t, '')], default=0)
        return es[t]
    for t in T: ES(t)
    tot = max(es[t] + D[t] for t in T)
    succ = {t: [s for s in T if t in P.get(s, '')] for t in T}
    lf = {}
    def LF(t):
        if t not in lf: lf[t] = min([LF(s) - D[s] for s in succ[t]], default=tot)
        return lf[t]
    return tot, {t: (es[t], es[t] + D[t], LF(t) - D[t], LF(t), LF(t) - D[t] - es[t]) for t in T}

def paths(D, P):
    T = list(D); succ = {t: [s for s in T if t in P.get(s, '')] for t in T}; out = []
    def rec(p):
        if not succ[p[-1]]: out.append(p); return
        for s in succ[p[-1]]: rec(p + [s])
    for s in [t for t in T if not P.get(t)]: rec([s])
    return out

def levels(D, P):
    T = list(D); lv = []; done = set()
    while len(done) < len(T):
        cur = [t for t in T if t not in done and all(p in done for p in P.get(t, ''))]
        lv.append(cur); done |= set(cur)
    return lv

def reduce_prec(D, P):
    """supprime les antériorités redondantes (réduction transitive)"""
    anc = {}
    def A(t):
        if t not in anc:
            s = set()
            for p in P.get(t, ''): s |= {p} | A(p)
            anc[t] = s
        return anc[t]
    R = {}
    for t in D:
        ps = list(P.get(t, ''))
        R[t] = ''.join(p for p in ps if not any(p in A(q) for q in ps if q != p))
    return R

# ---------------------------------------------------------------- TikZ
def topo(nodes, arcs):
    ids = [n[0] for n in nodes]; indeg = {i: 0 for i in ids}
    for a in arcs: indeg[a[2]] += 1
    order = []; ready = [i for i in ids if indeg[i] == 0]
    while ready:
        i = ready.pop(0); order.append(i)
        for a in arcs:
            if a[1] == i:
                indeg[a[2]] -= 1
                if indeg[a[2]] == 0: ready.append(a[2])
    assert len(order) == len(ids), 'graphe AOA avec cycle'
    # vérifie qu'il n'y a pas deux arcs entre les mêmes étapes
    pairs = [(a[1], a[2]) for a in arcs]; assert len(pairs) == len(set(pairs)), ('arcs parallèles', pairs)
    return order

def aoa_times(nodes, arcs, dur):
    ids = [n[0] for n in nodes]
    X = {i: 0 for i in ids}; Y = {}
    order = topo(nodes, arcs)
    for j in order:
        ins = [(a, i) for (a, i, k, *_) in arcs if k == j]
        X[j] = max([X[i] + dur(a) for a, i in ins], default=0)
    end = order[-1]; Y[end] = X[end]
    for i in reversed(order):
        outs = [(a, k) for (a, ii, k, *_) in arcs if ii == i]
        if outs: Y[i] = min(Y[k] - dur(a) for a, k in outs)
    return X, Y

def aoa_tikz(nodes, arcs, D, scale=1.0, label_dur=True):
    dur = lambda a: 0 if a.startswith('*') else D[a]
    X, Y = aoa_times(nodes, arcs, dur)
    L = [r'\begin{tikzpicture}[x=%.2fcm,y=%.2fcm]' % (1.9 * scale, 1.25 * scale)]
    for (i, x, y) in nodes:
        L.append(r'\jalon{n%s}{%s,%s}{%s}{%s}{%s}' % (i, x, y, i, X[i], Y[i]))
    for arc in arcs:
        a, i, k = arc[:3]; opt = arc[3] if len(arc) > 3 else ''
        d = dur(a)
        crit = (X[i] == Y[i] and X[k] == Y[k] and X[i] + d == X[k])
        style = 'fict' if a.startswith('*') else 'arc'
        if crit: style += ',crit'
        lab = '' if a.startswith('*') else (r'%s\,%s' % (a, fr(D[a])) if label_dur else a)
        to = 'to[%s]' % opt if opt else '--'
        node = r'node[lab]{%s}' % lab if lab else ''
        L.append(r'\draw[%s] (n%s) %s %s (n%s);' % (style, i, to, node, k))
    L.append(r'\end{tikzpicture}')
    return '\n'.join(L), X, Y

def aon_tikz(D, P):
    R = reduce_prec(D, P); lv = levels(D, R)
    succ = {t: [s for s in D if t in R.get(s, '')] for t in D}
    pos = {}
    for c, tasks in enumerate(lv):
        n = len(tasks)
        if c > 0:  # ordre barycentrique : limite les croisements
            tasks = sorted(tasks, key=lambda t: -sum(pos[p][1] for p in R[t]) / max(1, len(R[t])))
        for r, t in enumerate(tasks): pos[t] = (c + 1, (n - 1) / 2 - r)
    L = [r'\begin{tikzpicture}[x=1.55cm,y=0.95cm]']
    L.append(r'\node[aon,fill=black!8] (S) at (0,0) {Début};')
    L.append(r'\node[aon,fill=black!8] (E) at (%d,0) {Fin};' % (len(lv) + 1))
    for t, (x, y) in pos.items(): L.append(r'\node[aon] (%s) at (%s,%s) {%s\,%s};' % (t, x, '%g' % y, t, fr(D[t])))
    for t in D:
        if not R.get(t): L.append(r'\draw[aonarc] (S) -- (%s);' % t)
        for p in R.get(t, ''): L.append(r'\draw[aonarc] (%s) -- (%s);' % (p, t))
        if not succ[t]: L.append(r'\draw[aonarc] (%s) -- (E);' % t)
    L.append(r'\end{tikzpicture}')
    return '\n'.join(L)

def gantt_tikz(D, rows, T, width=13.0):
    order = sorted(D, key=lambda t: (rows[t][0], t))
    u = width / T; step = 1 if T <= 12 else (2 if T <= 24 else 5)
    L = [r'\begin{tikzpicture}[x=%.4fcm,y=-0.5cm]' % u]
    n = len(order)
    ticks = [k for k in range(0, T + 1, step) if k == T or T - k >= 0.6 * step] + ([T] if T % step else [])
    for k in ticks:
        L.append(r'\draw[black!15] (%d,0.3) -- (%d,%s); \node[font=\scriptsize] at (%d,-0.1) {%d};' % (k, k, n + 0.2, k, k))
    for r, t in enumerate(order, start=1):
        es, ef, ls, lf, s = rows[t]
        col = 'fill=crit' if s == 0 else 'fill=barre'
        L.append(r'\node[anchor=east,font=\small] at (0,%d) {%s};' % (r, t))
        L.append(r'\fill[%s] (%s,%s) rectangle (%s,%s);' % (col, es, r - 0.32, ef, r + 0.32))
        if s > 0: L.append(r'\draw[marge] (%s,%d) -- (%s,%d);' % (ef, r, lf, r))
    L.append(r'\end{tikzpicture}')
    return '\n'.join(L)

def matrice(D, P):
    T = list(D); lv = levels(D, P); niv = {t: i for i, l in enumerate(lv) for t in l}
    L = [r'{\small\setlength{\tabcolsep}{%spt}' % (3 if len(T) > 12 else 5),
         r'\begin{tabular}{@{}c|%s|c@{}}' % ('c' * len(T)),
         r'\toprule',
         r'Tâche & ' + ' & '.join(T) + r' & Niveau\\ \midrule']
    for t in T:
        L.append('%s & ' % t + ' & '.join('X' if p in P.get(t, '') else '' for p in T) + r' & %d\\' % niv[t])
    L += [r'\bottomrule', r'\end{tabular}}']
    return '\n'.join(L), lv

def calc_lines(nodes, arcs, D, X, Y):
    dur = lambda a: 0 if a.startswith('*') else D[a]
    ids = topo(nodes, arcs); Lx = []; Ly = []
    for j in ids[1:]:
        ins = [(a, i) for (a, i, k, *_) in arcs if k == j]
        terms = ['%s+%s' % (X[i], fr(dur(a))) for a, i in ins]
        if len(ins) == 1: Lx.append(r'$X_{%s}=%s=%s$' % (j, terms[0], X[j]))
        else: Lx.append(r'$X_{%s}=\max(%s)=%s$' % (j, r';\,'.join(terms), X[j]))
    for i in reversed(ids[:-1]):
        outs = [(a, k) for (a, ii, k, *_) in arcs if ii == i]
        terms = ['%s-%s' % (Y[k], fr(dur(a))) for a, k in outs]
        if len(outs) == 1: Ly.append(r'$Y_{%s}=%s=%s$' % (i, terms[0], Y[i]))
        else: Ly.append(r'$Y_{%s}=\min(%s)=%s$' % (i, r';\,'.join(terms), Y[i]))
    return Lx, Ly

def table_dates(D, rows):
    L = [r'{\small\begin{tabular}{@{}l%s@{}}' % ('c' * len(D)), r'\toprule',
         'Tâche & ' + ' & '.join(D) + r'\\ \midrule']
    for k, name in enumerate(['ES', 'EF', 'LS', 'LF', 'S']):
        cells = []
        for t in D:
            v = rows[t][k]
            cells.append(r'\textcolor{crit}{\textbf{%s}}' % v if (k == 4 and v == 0) else str(v))
        L.append(name + ' & ' + ' & '.join(cells) + r'\\')
    L += [r'\bottomrule', r'\end{tabular}}']
    return '\n'.join(L)

def write(name, txt):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f: f.write(txt + '\n')

def pert_bundle(key, D, P, nodes, arcs, scale=1.0):
    T, rows = pert(D, P)
    crit = ['--'.join(p) for p in paths(D, P) if sum(D[t] for t in p) == T]
    mat, lv = matrice(D, P)
    g, X, Y = aoa_tikz(nodes, arcs, D, scale)
    assert X[nodes[-1][0]] == T, (key, X, T)
    Lx, Ly = calc_lines(nodes, arcs, D, X, Y)
    nf = sum(1 for a in arcs if a[0].startswith('*'))
    write(f'{key}_matrice.tex', mat)
    write(f'{key}_niveaux.tex', r' ; '.join(r'\textbf{%s} : %s' % (['0','I','II','III','IV','V','VI','VII','VIII','IX','X'][i] if False else i, ', '.join(l)) for i, l in enumerate(lv)))
    write(f'{key}_aon.tex', aon_tikz(D, P))
    write(f'{key}_aoa.tex', g)
    write(f'{key}_params.tex', r'$n=%d$ tâches réelles, $n_f=%d$ fictive%s, $k=n+n_f=%d$ arcs, $m=%d$ étapes.' % (len(D), nf, 's' if nf > 1 else '', len(D) + nf, len(nodes)))
    write(f'{key}_calcx.tex', r'\begin{multicols}{3}\small' + '\n' + r'\\'.join(Lx) + '\n' + r'\end{multicols}')
    write(f'{key}_calcy.tex', r'\begin{multicols}{3}\small' + '\n' + r'\\'.join(Ly) + '\n' + r'\end{multicols}')
    write(f'{key}_dates.tex', table_dates(D, rows))
    write(f'{key}_gantt.tex', gantt_tikz(D, rows, T))
    write(f'{key}_crit.tex', r'Chemin critique : \textbf{%s}, durée minimale \textbf{%d}.' % (' et '.join(c.replace('--', '') for c in crit), T))
    print(f'{key}: T={T} crit={crit} nf={nf} m={len(nodes)}')
    return T, rows

# ---------------------------------------------------------------- PERT-COST
def cost_next(t, d, Dn, b):
    k = Dn[t] - d; bt = b[t]
    return bt[min(k, len(bt) - 1)] if isinstance(bt, list) else bt

def cpm(Dn, Da, P, b, C, full=False):
    """full=True : on continue à réduire au-delà de l'optimum (courbe coût-durée du prof, COST90)"""
    d = dict(Dn); log = []; allp = paths(Dn, P)
    while True:
        L = lambda p: sum(d[t] for t in p)
        T = max(L(p) for p in allp); crit = [p for p in allp if L(p) == T]
        ct = sorted({t for p in crit for t in p if d[t] > Da[t]})
        best = None
        for r in range(1, len(ct) + 1):
            for S in itertools.combinations(ct, r):
                if all(any(t in S for t in p) for p in crit):
                    c = sum(cost_next(t, d[t], Dn, b) for t in S)
                    if best is None or c < best[0] - 1e-9: best = (c, S)
        cand = {t: cost_next(t, d[t], Dn, b) for t in ct}
        stop = best is None or best[0] >= C - 1e-9
        log.append(dict(T=T, crit=[''.join(p) for p in crit], cand=cand, best=best, stop=stop, d=dict(d)))
        if best is None or (stop and not full): break
        for t in best[1]: d[t] -= 1
    return d, log

def direct_delta(d, Dn, b):
    s = 0
    for t in Dn:
        for k in range(Dn[t] - d[t]):
            bt = b[t]; s += bt[min(k, len(bt) - 1)] if isinstance(bt, list) else bt
    return s

def exact(Dn, Da, P, b, C):
    allp = paths(Dn, P); best = None; T_ = list(Dn)
    for combo in itertools.product(*[range(Da[t], Dn[t] + 1) for t in T_]):
        d = dict(zip(T_, combo)); L = max(sum(d[t] for t in p) for p in allp)
        c = direct_delta(d, Dn, b) + C * L
        if best is None or c < best[0] - 1e-9: best = (c, L, d)
    return best

def cost_bundle(key, Dn, Da, P, b, C, nodes, arcs, CN=None, scale=1.0, check=True):
    T0, rows = pert(Dn, P)
    d, log = cpm(Dn, Da, P, b, C)
    Tf = max(sum(d[t] for t in p) for p in paths(Dn, P))
    dd = direct_delta(d, Dn, b)
    if check:
        ex = exact(Dn, Da, P, b, C)
        assert abs(ex[0] - (dd + C * Tf)) < 1e-6 and ex[1] == Tf, (key, ex, dd, Tf)
    # graphes
    g0, _, _ = aoa_tikz(nodes, arcs, Dn, scale); write(f'{key}_aoa0.tex', g0)
    g1, _, _ = aoa_tikz(nodes, arcs, d, scale); write(f'{key}_aoaopt.tex', g1)
    # tableau des données
    def bstr(t):
        bt = b[t]
        if Dn[t] == Da[t]: return '--'
        if isinstance(bt, list): return ' puis '.join(fr(x) for x in bt[:2]) + ('\\,(suivants)' if len(bt) > 2 or Dn[t]-Da[t] > 2 else '')
        return fr(bt)
    L = [r'{\small\begin{tabular}{@{}lcccc@{}}', r'\toprule',
         r'Tâche & Antériorités & $t_N$ & $t_A$ & $b_i$ (coût marginal) \\ \midrule']
    for t in Dn: L.append(r'%s & %s & %s & %s & %s\\' % (t, P.get(t, '') or '--', Dn[t], Da[t], bstr(t)))
    L += [r'\bottomrule', r'\end{tabular}}']
    write(f'{key}_donnees.tex', '\n'.join(L))
    # boucles (format du prof : candidates, choix, puis bilan Direct / Indirect / Total à chaque étape)
    _, flog = cpm(Dn, Da, P, b, C, full=True)
    L = [r'{\small\begin{tabularx}{\linewidth}{@{}c >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}p{2.3cm} r r r@{}}', r'\toprule',
         r'$T_{cc}$ & Chemins critiques & Candidates $[\,b_i\,]$ & Réduction & Direct & Indirect & Total \\ \midrule']
    cum = 0; pts = []; opt_T = Tf
    for i, e in enumerate(flog):
        cand = ' '.join(r'%s(%s)' % (t, fr(v)) for t, v in e['cand'].items()) or '--'
        tot = cum + C * e['T']; pts.append((e['T'], tot))
        if e['best'] is None: red = 'aucune possible'
        else:
            red = r'%s $-1$ : $+%s$' % ('+'.join(e['best'][1]), fr(e['best'][0]))
            if e['T'] == opt_T: red += r' $\ge %s$ \textbf{STOP}' % fr(C)
        grey = e['T'] < opt_T
        row = r'%d & %s & [ %s ] & %s & %s & %s & %s\\' % (
            e['T'], ', '.join(e['crit']), cand, red, fr(cum), r'%s$\times$%d$=$%s' % (fr(C), e['T'], fr(C * e['T'])),
            (r'\textbf{\textcolor{crit}{%s}}' % fr(tot)) if e['T'] == opt_T else fr(tot))
        if grey: row = r'\rowcolor{black!5}' + row
        L.append(row)
        if e['best'] is not None: cum += e['best'][0]
    L += [r'\bottomrule', r'\end{tabularx}}']
    write(f'{key}_boucles.tex', '\n'.join(L))
    # courbe coût-durée (comme COST90)
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    G = [r'\begin{tikzpicture}\begin{axis}[width=0.62\linewidth,height=5.2cm,xlabel={Durée $T_{cc}$},ylabel={Total (direct ajouté + indirect)},'
         r'xtick={%s},grid=major,grid style={black!10},tick label style={font=\scriptsize},label style={font=\small},'
         r'yticklabel style={/pgf/number format/fixed,/pgf/number format/use comma,/pgf/number format/1000 sep={\,}}]' % ','.join(str(x) for x in sorted(xs)),
         r'\addplot[mark=*,thick,color=black!70] coordinates {%s};' % ' '.join('(%s,%s)' % (x, y) for x, y in pts),
         r'\addplot[only marks,mark=*,mark size=3.2pt,color=crit] coordinates {(%s,%s)};' % (opt_T, dd + C * Tf),
         r'\node[anchor=south west,font=\scriptsize,text=crit] at (axis cs:%s,%s) {optimum};' % (opt_T, dd + C * Tf),
         r'\end{axis}\end{tikzpicture}']
    write(f'{key}_courbe.tex', '\n'.join(G))
    gain = C * (T0 - Tf)
    txt = (r'Durée : $%d \to %d$ (gain de %d unités de temps). Surcoût direct : $+%s$. Économie sur les frais indirects : $-%s\times%d=-%s$. '
           r'\textbf{Bilan : %s}.' % (T0, Tf, T0 - Tf, fr(dd), fr(C), T0 - Tf, fr(gain), ('$' + fr(dd - gain) + '$') if dd - gain < 0 else '$+' + fr(dd - gain) + '$'))
    if CN is not None:
        n0 = sum(CN.values())
        txt += r' Coût total : $%s + %s\times%d = %s$ en durées normales, $%s + %s\times%d = %s$ à l\'optimum.' % (
            fr(n0), fr(C), T0, fr(n0 + C * T0), fr(n0 + dd), fr(C), Tf, fr(n0 + dd + C * Tf))
    write(f'{key}_bilan.tex', txt)
    write(f'{key}_durees.tex', ', '.join(r'%s\,%s' % (t, d[t]) for t in Dn))
    print(f'{key}: T {T0}->{Tf} dd={dd} bilan={dd-gain}')
    return d, log

# ================================================================ DONNÉES
ACEGI_D = {'A':3,'B':4,'C':2,'D':6,'E':5,'F':3,'G':7,'H':5,'I':8}
ACEGI_P = {'B':'A','C':'A','D':'BC','E':'C','F':'C','G':'E','H':'EF','I':'DGH'}
ACEGI_N = [(1,0,0),(2,1,0),(3,2.6,1.3),(4,2.3,-1),(5,3.6,-0.4),(6,4.6,-1.4),(7,5.6,0.6),(8,6.8,0.6)]
ACEGI_A = [('A',1,2),('B',2,3),('C',2,4),('*1',4,3),('D',3,7),('E',4,5),('F',4,6),('*2',5,6),('G',5,7),('H',6,7),('I',7,8)]

if __name__ == '__main__':
    pert_bundle('acegi', ACEGI_D, ACEGI_P, ACEGI_N, ACEGI_A)
    pert_bundle('exo1', {'A':15,'B':3,'C':2,'D':8,'E':7,'F':1,'G':3},
                {'B':'ACEF','C':'A','D':'A','F':'A','G':'ACE'},
                [(1,0,0),(2,1.4,0),(3,2.6,1.2),(4,2.8,-0.9),(5,4.2,0)],
                [('A',1,2),('E',1,3,'bend left=25'),('C',2,3),('F',2,4),('*',3,4),('D',2,5),('G',3,5),('B',4,5)])
    pert_bundle('exo2', {'A':3,'B':1,'C':5,'D':6,'E':4,'F':2,'G':9,'H':5,'I':8,'J':2,'K':3,'L':7},
                {'B':'A','C':'A','D':'CI','E':'BD','F':'CI','G':'EF','I':'H','J':'H','K':'I','L':'JK'},
                [(1,0,0),(2,1.2,1.3),(3,1.2,-1.3),(4,2.4,-1.3),(5,3.1,0),(6,4.3,0.9),(7,5.5,0),(8,4.6,-1.9),(9,6.7,0)],
                [('A',1,2),('H',1,3),('I',3,4),('*',4,5),('C',2,5),('B',2,6,'bend left=20'),('D',5,6),('F',5,7),('E',6,7),('K',4,8),('J',3,8,'bend right=25'),('G',7,9),('L',8,9)])
    pert_bundle('exo3', {'A':5,'B':4,'C':3,'D':3,'E':15,'F':8,'G':7,'H':10,'I':12,'J':3,'K':4,'L':4,'M':4,'N':3,'O':4,'P':4,'Q':2,'R':6},
                {'B':'A','C':'A','D':'A','E':'A','F':'C','G':'C','H':'A','I':'BD','J':'EI','K':'FG','L':'A','M':'LJK','N':'MH','O':'P','P':'N','Q':'OR','R':'I'},
                [(1,0,0),(2,1,0),(3,1.8,2.1),(4,2.7,1.5),(5,3.7,1.5),(6,4.6,0.8),(7,2.0,-1.0),(8,2.9,-1.9),(10,4.0,-1.0),(9,5.5,0),(11,6.5,0),(12,7.5,0),(13,8.5,0),(14,9.5,0),(15,10.5,0)],
                [('A',1,2),('D',2,3),('*1',3,4),('B',2,4),('I',4,5),('E',2,6,'bend left=10'),('*2',5,6),('J',6,9),
                 ('C',2,7),('G',7,8),('*3',8,10),('F',7,10),('K',10,9),('L',2,9,'bend right=8'),
                 ('M',9,11),('H',2,11,'out=-70,in=-110,looseness=1.2'),('N',11,12),('P',12,13),('O',13,14),('R',5,14,'bend left=18'),('Q',14,15)],
                scale=1.15)
    pert_bundle('exo4', {'A':2,'B':1,'C':1,'D':2,'E':1,'F':2,'G':1,'H':3},
                {'C':'BEH','D':'C','E':'A','F':'B','G':'DF'},
                [(1,0,0),(2,1.2,1.2),(3,2.4,0),(4,1.2,-1.4),(5,3.6,0),(6,4.8,0),(7,6.0,0)],
                [('A',1,2),('E',2,3),('H',1,3),('B',1,4),('*',4,3),('C',3,5),('D',5,6),('F',4,6,'bend right=20'),('G',6,7)])
    P13 = {'A':'BE','C':'F','D':'J','F':'K','G':'J','H':'J','I':'D','J':'A','K':'M','L':'D','M':'LIHG'}
    D13 = {'A':2,'B':6,'C':2,'D':8,'E':3,'F':2,'G':5,'H':10,'I':4,'J':5,'K':1,'L':2,'M':2}
    N13 = [(1,0,0),(2,0.65,-1.3),(3,1.3,0),(4,2.4,0),(5,3.5,0),(6,4.6,1.4),(7,5.7,2.1),(8,5.4,-1.4),(9,6.8,0),(10,7.8,0),(11,8.8,0),(12,9.8,0),(13,10.8,0)]
    A13 = [('B',1,3),('E',1,2),('*1',2,3),('A',3,4),('J',4,5),('D',5,6),('I',6,9,'bend left=15'),('L',6,7),('*2',7,9),('G',5,9),('H',5,8),('*3',8,9),
           ('M',9,10),('K',10,11),('F',11,12),('C',12,13)]
    pert_bundle('prep13', D13, P13, N13, A13, scale=1.1)

    # ---------------- PERT-COST
    cost_bundle('cacegi', ACEGI_D, {'A':1,'B':3,'C':2,'D':4,'E':4,'F':2,'G':4,'H':4,'I':5}, ACEGI_P,
                {'A':1,'B':2,'C':0,'D':1.5,'E':1.3,'F':1.5,'G':1.2,'H':0.6,'I':1.6}, 1.5, ACEGI_N, ACEGI_A)
    cost_bundle('classe', {'A':3,'B':7,'C':4,'D':5,'E':8}, {'A':1,'B':3,'C':2,'D':2,'E':1}, {'B':'A','C':'A','D':'C','E':'BD'},
                {'A':800,'B':200,'C':800,'D':400,'E':1200}, 900,
                [(1,0,0),(2,1.2,0),(3,2.4,-1),(4,3.6,0),(5,4.8,0)],
                [('A',1,2),('B',2,4,'bend left=20'),('C',2,3),('D',3,4),('E',4,5)],
                CN={'A':400,'B':200,'C':500,'D':300,'E':600})
    cost_bundle('cexo1', {'A':5,'B':4,'C':4,'D':6}, {'A':2,'B':2,'C':4,'D':3}, {'C':'A','D':'B'},
                {'A':40,'B':[35,80],'C':0,'D':[45,110,110]}, 90,
                [(1,0,0),(2,1.4,0.9),(3,1.4,-0.9),(4,2.8,0)],
                [('A',1,2),('C',2,4),('B',1,3),('D',3,4)])
    cost_bundle('cexo2', {'A':3,'B':2,'C':7,'D':4,'E':3,'F':6,'G':4}, {'A':2,'B':2,'C':4,'D':3,'E':3,'F':4,'G':3},
                {'B':'A','C':'A','D':'B','E':'CD','G':'EF'}, {'A':10,'B':0,'C':20,'D':30,'E':0,'F':5,'G':40}, 100,
                [(1,0,0),(2,1.2,0.8),(3,2.4,1.6),(4,3.6,0.8),(5,4.8,0),(6,6.0,0)],
                [('A',1,2),('B',2,3),('D',3,4),('C',2,4),('E',4,5),('F',1,5,'bend right=20'),('G',5,6)],
                CN={'A':190,'B':120,'C':90,'D':120,'E':100,'F':60,'G':100})
    cost_bundle('cexo3', {'A':2,'B':4,'C':10,'D':6,'E':4,'F':5,'G':7,'H':9,'I':7,'J':8,'K':4,'L':5,'M':2,'N':6},
                {'A':1,'B':2,'C':7,'D':4,'E':3,'F':3,'G':4,'H':6,'I':5,'J':6,'K':3,'L':3,'M':1,'N':3},
                {'B':'A','C':'B','D':'C','E':'C','F':'E','G':'D','H':'EG','I':'C','J':'FI','K':'J','L':'J','M':'H','N':'KL'},
                {'A':100,'B':50,'C':80,'D':40,'E':160,'F':40,'G':40,'H':60,'I':30,'J':30,'K':40,'L':50,'M':100,'N':60}, 70,
                [(1,0,0),(2,1,0),(3,2,0),(4,3,0),(5,4,1.5),(6,4,0),(8,5,1.5),(7,5,-1.3),(10,6.2,1.5),(9,6.2,-1.3),(12,7.1,-2.2),(11,7.6,-0.8),(13,8.6,0.3)],
                [('A',1,2),('B',2,3),('C',3,4),('D',4,5),('E',4,6),('G',5,8),('*1',6,8),('F',6,7),('I',4,7,'bend right=25'),('J',7,9),('H',8,10),
                 ('K',9,11),('L',9,12),('*2',12,11),('M',10,13),('N',11,13)],
                CN={'A':180,'B':320,'C':620,'D':260,'E':410,'F':180,'G':900,'H':200,'I':210,'J':430,'K':160,'L':250,'M':100,'N':330},
                check=False, scale=1.0)
    cost_bundle('annexe', {'A':2,'B':3,'C':6,'D':4,'E':2,'F':7,'G':4,'H':3}, {'A':1,'B':1,'C':5,'D':3,'E':1,'F':6,'G':3,'H':2},
                {'D':'B','E':'B','F':'B','G':'AD','H':'EC'}, {'A':50,'B':60,'C':25,'D':40,'E':10,'F':30,'G':70,'H':20}, 65,
                [(1,0,0),(2,1.3,0),(3,2.6,1.1),(4,2.6,-1.1),(5,3.9,0)],
                [('B',1,2),('A',1,3,'bend left=20'),('D',2,3),('C',1,4,'bend right=20'),('E',2,4),('F',2,5),('G',3,5),('H',4,5)],
                CN={'A':80,'B':70,'C':110,'D':60,'E':90,'F':85,'G':105,'H':50})
    A13c = dict(D13); A13c.update({'D':6,'G':3,'H':6,'I':1,'L':1})
    b13 = {t: 0 for t in D13}; b13.update({'D':60,'G':80,'H':10,'I':50,'L':30})
    cost_bundle('cprep13', D13, A13c, P13, b13, 100, N13, A13, scale=1.1)
