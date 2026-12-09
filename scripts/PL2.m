%% PL2 - Transport de conteneurs D1, D2 -> magasins A, B, C
% x = [x1A x1B x1C x2A x2B x2C] : conteneurs envoyes du depot i au magasin j
f = [3 2.2 2.9 3.4 2.4 2.5]';      % couts unitaires

A = [1 1 1 0 0 0;                  % disponibilite D1
     0 0 0 1 1 1];                 % disponibilite D2
b = [250; 450];

Aeq = [1 0 0 1 0 0;                % demande A
       0 1 0 0 1 0;                % demande B
       0 0 1 0 0 1];               % demande C
beq = [200; 200; 200];
lb = zeros(6, 1);

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, Aeq, beq, lb, [], opts);

X = reshape(x, 3, 2)'              % lignes = D1, D2 ; colonnes = A, B, C
fprintf('Cout minimal = %.2f\n', fval);
