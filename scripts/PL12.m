%% PL12 - max 4x1 + 6x2  sc  x1^2 + x2^2 = 13  (modele de l'annexe 6)
x0 = [0.5 0.5];                 % valeurs initiales
lb = [0 0];  ub = [];           % x1, x2 >= 0
A = [];  B = [];                % pas de contrainte lineaire d'inegalite
Aeq = [];  Beq = [];            % pas de contrainte lineaire d'egalite

obj = @(x) -4*x(1) - 6*x(2);    % max -> min de l'oppose

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('x1 = %.4f ; x2 = %.4f ; z max = %.4f\n', x, -fval);
fprintf('Multiplicateur fmincon = %.4f\n', lambda.eqnonlin);

function [c, ceq] = OPTcontNL(x)
ceq = x(1)^2 + x(2)^2 - 13;     % contrainte non lineaire d'egalite
c = [];                         % pas de contrainte c(x) <= 0
end
