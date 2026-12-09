%% PL14 - Tremie : cylindre (hauteur h) sur un cone (hauteur k)
% x(1) = h [m] ; x(2) = k [m] ; rayon r = 6 dm = 0.6 m ; V = 3 m^3
% surface = paroi du cylindre + paroi du cone (tremie ouverte en haut)
r = 0.6;
x0 = [1 1];
lb = [0 0];  ub = [];
A = [];  B = [];  Aeq = [];  Beq = [];

obj = @(x) 2*pi*r*x(1) + pi*r*sqrt(r^2 + x(2)^2);

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

fprintf('h = %.4f m ; k = %.4f m ; surface min = %.4f m^2\n', x, fval);
fprintf('Volume = %.4f m^3 ; multiplicateur fmincon = %.4f\n', ...
        pi*r^2*(x(1) + x(2)/3), lambda.eqnonlin);

function [c, ceq] = OPTcontNL(x)
r = 0.6;  V = 3;
ceq = pi*r^2*x(1) + pi*r^2*x(2)/3 - V;   % volume cylindre + cone
c = [];
end
