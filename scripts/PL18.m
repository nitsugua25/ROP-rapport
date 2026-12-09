%% PL18 - Parallelepipede de volume maximal
% x(1) = x largeur, x(2) = y longueur, x(3) = z hauteur [cm]
x0 = [20 10 10];
lb = [0 0 0];  ub = [];
A = [];  B = [];
Aeq = [1 -2 0];  Beq = 0;                % largeur = 2 x longueur

obj = @(x) -x(1)*x(2)*x(3);              % max V -> min -V

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('x = %.4f ; y = %.4f ; z = %.4f cm\n', x);
fprintf('Volume max = %.2f cm^3\n', -fval);
fprintf('Multiplicateurs fmincon : surface %.4f ; x = 2y %.4f\n', ...
        lambda.eqnonlin, lambda.eqlin);

function [c, ceq] = OPTcontNL(x)
ceq = 2*(x(1)*x(2) + x(1)*x(3) + x(2)*x(3)) - 2700;   % 2700 cm^2
c = [];
end
