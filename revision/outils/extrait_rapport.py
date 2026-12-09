"""Copie les chapitres PL1-PL19 du rapport dans gen/, sans les scripts ni les sorties MATLAB
(l'examen est sur papier : on garde modèle, résolution à la main et conclusion)."""
import os, re
H = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(H, '..', '..', 'chapters')
O = os.path.join(H, '..', 'gen')
for name in ['programmation_lineaire', 'programmation_non_lineaire']:
    src = open(os.path.join(R, name + '.tex'), encoding='utf-8').read().split('\n')
    out = []; skip = False
    for line in src:
        s = line.strip()
        if s.startswith(r'\paragraph{Vérification MATLAB'):
            skip = True; continue
        if skip:
            if s == '' or s.startswith(r'\paragraph') or s.startswith(r'\section'): skip = False
            else: continue
        if s.startswith(r'\script{') or s.startswith(r'\sortie{'): continue
        line = line.replace(r'\chapter{', r'\chapter{Corrigés -- ')
        line = re.sub(r'\\paragraph\{([^}]*)\.\}', r'\\paragraph{\1}', line)  # le style ajoute déjà le point
        out.append(line)
    txt = '\n'.join(out)
    left = re.findall(r'\\cref\{lst:[^}]*\}', txt)
    if left: print(name, 'références restantes :', left)
    with open(os.path.join(O, 'rapport_' + name + '.tex'), 'w', encoding='utf-8') as f: f.write(txt)
print('ok')
