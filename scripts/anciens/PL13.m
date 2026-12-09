%% PL 13 - Resolution numerique avec fmincon
% Hypothese : P appartient au segment [AB].
% A=(0,0), B=(10,0), C=(10,3), coordonnees en km.
% Variables : x(1)=abscisse de P, x(2)=ordonnee de P.
% Contrainte : P sur [AB], donc x(2)=0 et 0 <= x(1) <= 10.

% Cout : 400000 euros/km sur AP, puis 500000 euros/km sur PC.
objectif = @(x) 400000 * sqrt(x(1)^2 + x(2)^2) + ...
                500000 * sqrt((10 - x(1))^2 + (3 - x(2))^2);

x0 = [5, 0];             % point initial [km]
lb = [0, 0];              % bornes inferieures [km]
ub = [10, 0];             % bornes superieures [km], y=0 impose P sur AB
options = optimoptions('fmincon', 'Display', 'off', ...
                       'Algorithm', 'interior-point');

[P_opt, cout_opt, exitflag] = fmincon(objectif, x0, [], [], [], [], ...
                                      lb, ub, [], options);

AP = sqrt(P_opt(1)^2 + P_opt(2)^2);
PC = sqrt((10 - P_opt(1))^2 + (3 - P_opt(2))^2);

fprintf('Point pivot optimal P = (%.4f, %.4f) km\n', P_opt(1), P_opt(2));
fprintf('Distance AP : %.4f km\n', AP);
fprintf('Distance PC : %.4f km\n', PC);
fprintf('Cout minimal : %.2f euros\n', cout_opt);
fprintf('Indicateur de sortie fmincon : %d\n', exitflag);
