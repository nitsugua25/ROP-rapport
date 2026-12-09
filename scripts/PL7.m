%% PL7 - Mobilier de bibliotheque
% x(1), x(2) : nombre de meubles A et B
f  = [400; 600];           % min 400A + 600B
A  = [-110 -220;           % petit format : 110A + 220B >= 4400
      -100 -100];          % grand format : 100A + 100B >= 2600
b  = [-4400; -2600];
lb = [0; 0];
ub = [9600/400; 9600/600]; % 9600 max par fournisseur -> A <= 24, B <= 16

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, [], [], lb, ub, opts);

fprintf('A = %.2f ; B = %.2f ; depense min = %.2f\n', x(1), x(2), fval);
fprintf('Livres PF : %.0f ; livres GF : %.0f\n', -A*x);
