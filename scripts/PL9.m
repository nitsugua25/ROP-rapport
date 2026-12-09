%% PL9 - Raffinerie, programme lineaire en nombres entiers
% x(1), x(2) : barils de Brut 1 et Brut 2 traites par jour
% marge/baril = ventes des produits - achat - cout de production
prix = [36 24 21 10];                  % essence, kerosene, mazout, residu
R    = [0.80 0.44;                     % rendements
        0.05 0.10;
        0.10 0.36;
        0.05 0.10];
OP = prix*R - [24 16] - [0.5 1];       % = [8.1 9.8] $/baril

AP = R(1:3, :);                        % productions maximales
bP = [24000 2000 6000];
lP = [0 0];  uP = [inf inf];

% IP1 n'existe plus : on utilise intlinprog (intcon = [1 2])
opts = optimoptions('intlinprog', 'RelativeGapTolerance', 0, ...
                    'AbsoluteGapTolerance', 0, 'Display', 'off');
[x, OPval] = intlinprog(-OP, [1 2], AP, bP, [], [], lP, uP, opts);

% relaxation continue pour comparaison
xr = linprog(-OP, AP, bP, [], [], lP, uP, optimoptions('linprog','Display','off'));

fprintf('Marges : %.2f et %.2f $/baril\n', OP);
fprintf('Solution continue : x = [%.2f %.2f], z = %.2f $\n', xr, OP*xr);
fprintf('Solution entiere  : x = [%d %d], z = %.2f $/jour\n', round(x), -OPval);
fprintf('Essence %.2f, kerosene %.2f, mazout %.2f barils/jour\n', AP*x);
