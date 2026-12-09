%% PL19 - Emplacement d'une antenne (x, y) [km]
% min somme des heures de communication x distance au client
x0 = [8 4];
lb = [];  ub = [];
A = [];  B = [];  Aeq = [];  Beq = [];

clients = [5 10; 10 5; 0 12; 12 0];
w = [200 150 200 500];                   % heures de communication
obj = @(x) w * sqrt(sum((clients - x).^2, 2));

options = optimoptions('fmincon', 'Display', 'off');
[x, fval, ~, ~, lambda] = fmincon(obj, x0, A, B, Aeq, Beq, lb, ub, ...
                                  @OPTcontNL, options);

% contraintes non convexes : on relance depuis d'autres points initiaux
for p0 = [0 0; 10 10; 2 5; 12 3; -2 2]'
    [xp, fp, ~, ~, lp] = fmincon(obj, p0', A, B, Aeq, Beq, lb, ub, ...
                                 @OPTcontNL, options);
    if fp < fval - 1e-6
        x = xp;  fval = fp;  lambda = lp;
    end
end

d = sqrt(sum((clients - x).^2, 2))';
fprintf('Antenne : x = %.4f km ; y = %.4f km\n', x);
fprintf('Cout pondere min = %.2f h.km\n', fval);
fprintf('Distances aux clients 1 a 4 : %s km\n', mat2str(round(d, 3)));
fprintf('Distances aux antennes existantes : %.3f et %.3f km\n', ...
        norm(x - [-5 10]), norm(x - [5 0]));
fprintf('Multiplicateurs fmincon : %s\n', mat2str(round(lambda.ineqnonlin', 3)));

function [c, ceq] = OPTcontNL(x)
c = [25 - ((x(1) + 5)^2 + (x(2) - 10)^2);    % au moins 5 km de (-5,10)
     25 - ((x(1) - 5)^2 + x(2)^2)];          % au moins 5 km de (5,0)
ceq = [];
end
