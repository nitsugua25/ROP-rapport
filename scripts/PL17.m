%% PL17 - Canette cylindrique de 128 cm^3
% x(1) = R [cm] ; x(2) = H [cm]
% surface = 2 fonds + paroi laterale
x0 = [3 5];
lb = [0 0];  ub = [];
A = [];  B = [];  Aeq = [];  Beq = [];

obj = @(x) 2*pi*x(1)^2 + 2*pi*x(1)*x(2);

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('R = %.4f cm ; H = %.4f cm ; surface min = %.4f cm^2\n', x, fval);
fprintf('H/R = %.4f ; multiplicateur fmincon = %.4f\n', ...
        x(2)/x(1), lambda.eqnonlin);

function [c, ceq] = OPTcontNL(x)
ceq = pi*x(1)^2*x(2) - 128;
c = [];
end
