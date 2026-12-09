%% PL11 - Constructeur automobile : primal et dual
opts = optimoptions('linprog', 'Display', 'off');

%% PRIMAL : max 16000x + 10000y
OP = [16000 10000];
AP = [1 1;                 % caoutchouc
      2 1];                % acier
bP = [400 600];
lP = [0 0];  uP = [inf inf];
[x, OPval] = linprog(-OP, AP, bP, [], [], lP, uP, opts);

%% DUAL : min 400u + 600v
OD = bP;  AD = AP';  bD = OP;
lD = [0 0];  uD = [inf inf];
[y, ODval] = linprog(OD, -AD, -bD, [], [], lD, uD, opts);

fprintf('Primal : x = %g voitures A, y = %g voitures B, CA = %g euros\n', x, -OPval);
fprintf('Dual   : u = %g euros, v = %g euros, valeur = %g euros\n', y, ODval);
