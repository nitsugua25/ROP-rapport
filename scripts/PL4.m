%% PL4 - POWERCO : 3 centrales -> 4 villes
% x = [x11..x14 x21..x24 x31..x34] : GWh de la centrale i vers la ville j
f = [ 8;  6; 10; 9; ...
      9; 12; 13; 7; ...
     14;  9; 16; 5];

A = [1 1 1 1  0 0 0 0  0 0 0 0;    % capacite centrale 1
     0 0 0 0  1 1 1 1  0 0 0 0;    % capacite centrale 2
     0 0 0 0  0 0 0 0  1 1 1 1];   % capacite centrale 3
b = [35; 50; 40];

Aeq = repmat(eye(4), 1, 3);        % demande de chaque ville
beq = [45; 20; 30; 30];
lb = zeros(12, 1);

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, Aeq, beq, lb, [], opts);

X = reshape(x, 4, 3)'              % lignes = centrales, colonnes = villes
fprintf('Cout minimal = %.2f\n', fval);
