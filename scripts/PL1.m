%% PL1 - Fonderie : tuyaux (T) et contrepoids (C)
% x(1) = T : tonnes de tuyaux par semaine
% x(2) = C : tonnes de contrepoids par semaine
f  = -[1000; 1200];        % max 1000T + 1200C  ->  min -z
A  = [8 4;                 % polissage [h/t]
      4 6];                % peinture  [h/t]
b  = [160; 120];           % heures disponibles
lb = [0; 0];
ub = [34; 14];             % carnet de commandes [t]

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, [], [], lb, ub, opts);

fprintf('T = %.2f t ; C = %.2f t\n', x(1), x(2));
fprintf('Marge maximale z = %.2f\n', -fval);
fprintf('Polissage : %.1f / 160 h ; peinture : %.1f / 120 h\n', A*x);
