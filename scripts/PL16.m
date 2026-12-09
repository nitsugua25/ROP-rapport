%% PL16 - Repartition de 19 unites de gaz entre deux generateurs
% x(1) = x, x(2) = y : gaz brule dans les generateurs 1 et 2
x0 = [9.5 9.5];
lb = [0 0];  ub = [];
A = [];  B = [];
Aeq = [1 1];  Beq = 19;                  % contrainte lineaire x + y = 19

obj = @(x) -(2*log(1 + x(1)) + 4*log(1 + x(2)));   % max -> min

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  [], options);

fprintf('x = %.4f ; y = %.4f ; energie max = %.4f\n', x, -fval);
fprintf('Multiplicateur fmincon = %.4f (2/7 = %.4f)\n', lambda.eqlin, 2/7);
