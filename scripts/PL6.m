%% PL6 - Produits A et B
% x(1), x(2) : quantites de A et de B fabriquees par semaine
f  = -[160; 240];          % max 160A + 240B
A  = [300 400;             % budget pieces + MO
       10   5];            % heures de main-d'oeuvre
b  = [240000; 140*40];
lb = [0; 0];
ub = [480; 480];           % ventes maximales

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, [], [], lb, ub, opts);

fprintf('A = %.2f ; B = %.2f ; benefice max = %.2f\n', x(1), x(2), -fval);
fprintf('Budget : %.0f / 240000 ; heures : %.0f / 5600\n', A*x);
