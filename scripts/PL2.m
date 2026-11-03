f = [3 2.2 2.9 3.4 2.4 2.5]';      % coûts unitaires

% Disponibilités (inégalités)
A = [1 1 1 0 0 0;                  % D1
     0 0 0 1 1 1];                 % D2
b = [250; 450];

% Demandes (égalités)
Aeq = [1 0 0 1 0 0;                % magasin A
       0 1 0 0 1 0;                % magasin B
       0 0 1 0 0 1];               % magasin C
beq = [200; 200; 200];

lb = zeros(6,1);                   % xij >= 0

[x, fval, exitflag] = linprog(f, A, b, Aeq, beq, lb);

X = reshape(x, 3, 2)'              % matrice 2x3 (lignes D1, D2)
fprintf('Coût minimal : %.2f\n', fval);