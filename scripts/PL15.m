%% PL15 - Enceinte de reacteur : cylindre (R, H) + dome hemispherique
% x(1) = R [m] ; x(2) = H [m] ; volume cible V = 100000 m^3
% surface = base pi*R^2 + paroi 2*pi*R*H + dome 2*pi*R^2
x0 = [25 25];
lb = [0 0];  ub = [];
A = [];  B = [];  Aeq = [];  Beq = [];

obj = @(x) 3*pi*x(1)^2 + 2*pi*x(1)*x(2);

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('R = %.4f m ; H = %.4f m ; surface min = %.2f m^2\n', x, fval);
fprintf('Formule (3V/(5pi))^(1/3) = %.4f m\n', (3*1e5/(5*pi))^(1/3));
fprintf('Multiplicateur fmincon = %.5f\n', lambda.eqnonlin);

function [c, ceq] = OPTcontNL(x)
V = 100000;
ceq = pi*x(1)^2*x(2) + 2/3*pi*x(1)^3 - V;
c = [];
end
