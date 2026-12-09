%% PL13 - Autoroute A -> P -> C (notations de la figure)
% x(1) = x = PC [km] ; x(2) = y = PB [km]
% cout = 400000*(10 - y) sur [AP] + 500000*x sur [PC]
x0 = [4 2];
lb = [0 0];  ub = [Inf 10];     % P sur le segment [AB]
A = [];  B = [];  Aeq = [];  Beq = [];

obj = @(x) 400000*(10 - x(2)) + 500000*x(1);

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('PC = x = %.4f km ; PB = y = %.4f km ; AP = %.4f km\n', x, 10 - x(2));
fprintf('Cout minimal = %.2f\n', fval);
fprintf('Multiplicateur fmincon = %.2f\n', lambda.eqnonlin);

function [c, ceq] = OPTcontNL(x)
ceq = x(1)^2 - x(2)^2 - 9;      % Pythagore : PC^2 = PB^2 + BC^2
c = [];
end
