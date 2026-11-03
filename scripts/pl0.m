% TOOLBOX OPTIMIZATION PERT COST
% DONNEES DU RESEAU PERT - Exercice 1
%========================================================================
% Ordre des tâches : A B C D E F G
% Noeuds : 1 = début, 2 = fin de A, 3 = fin de C et E (début de G),
%          4 = fin de C, E, F (début de B), 5 = fin du projet
% Arcs : A(1-2) B(4-5) C(2-3) D(2-5) E(1-3) F(2-4) G(3-5) + fictive 3-4
n=7                                   % Nombre de tâches réelles
nf=1                                  % Nombre de tâches fictives (3->4, durée 0)
m=5                                   % Nombre d'étapes (noeuds)
k=n+nf                                % Nombre d'arcs
%        A  B  C  D  E  F  G
N =     [15  3  2  8  7  1  3]        % Durées normales
M =     [10  3  2  4  7  1  2]        % Durées accélérées (B : 3 = non compressible en attendant la vraie valeur ; mettre 2 si B est compressible)
CN =    [100 0  0  100 0 0 100]       % Coûts directs normaux
CM =    [200 0  0  300 0 0 140]       % Coûts directs accélérés (B : à remplir)
C=100                                 % Coût indirect par unité de temps
Ar=[1 -1  0  0  0;                    % A : 1->2
    0  0  0  1 -1;                    % B : 4->5
    0  1 -1  0  0;                    % C : 2->3
    0  1  0  0 -1;                    % D : 2->5
    1  0 -1  0  0;                    % E : 1->3
    0  1  0 -1  0;                    % F : 2->4
    0  0  1  0 -1]                    % G : 3->5
Af=[0 0 1 -1 0]                       % Fictive : 3->4
% CALCUL AUTOMATISE_OPTIMISATION SOUS CONTRAINTES
%=========================================================================
% Coûts marginaux
bij=(CM-CN)./(N-M)
% Correction pour les tâches incompressibles (division 0/0)
for i=1:n
    if N(i)==M(i)
        bij(i)=0
    end
end
% Calcul du jalonnement au plus tôt
f=ones(1,m)
A=[Ar;Af]
b=[-N zeros(1,nf)]'
lb=zeros(1,m)
ub=inf(1,m)
[x,fval]=linprog(f,A,b,[],[],lb,ub)
% Calcul du jalonnement au plus tard
g=[-ones(1,m-1) m]
[y,gval]=linprog(g,A,b,[],[],lb,ub)
% Calcul de l'optimum économique PERT COST
h=[zeros(1,m-1) C -bij]
if nf>0
    Ac=[Ar eye(n);Af zeros(nf,n)]
else
    Ac=[Ar eye(n)]
end
bc=zeros(k,1)
lb=[zeros(1,m) M]
ub=[inf(1,m) N]
[z,hval]=linprog(h,Ac,bc,[],[],lb,ub)
% Bilan économique
Bilan=sum((N'-z(m+1:m+n)).*bij')-C*(x(m)-z(m))