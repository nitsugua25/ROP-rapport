%% PL8 - Primal / dual (modele de l'annexe 2)
opts = optimoptions('linprog', 'Display', 'off');

%% Probleme (a) : max 10x1 + 24x2
OP = [10 24];
AP = [1 1;
      1 4;
      2 4];
bP = [2 4 5];
lP = [0 0];  uP = [inf inf];
[x, OPval] = linprog(-OP, AP, bP, [], [], lP, uP, opts);

OD = bP;  AD = AP';  bD = OP;          % dual : min bP*y sc AP'*y >= OP
lD = [0 0 0];  uD = [inf inf inf];
[y, ODval] = linprog(OD, -AD, -bD, [], [], lD, uD, opts);

fprintf('(a) primal : x = [%g %g], z = %g\n', x, -OPval);
fprintf('(a) dual   : y = [%g %g %g], w = %g\n', y, ODval);

%% Probleme (b) : max 6x1 + 4x2 (les >= sont multiplies par -1)
OP = [6 4];
AP = [ 4    5;
      -0.5 -1;
       4    1;
      -2   -1];
bP = [15 -1 12 -2];
lP = [0 0];  uP = [inf inf];
[x, OPval] = linprog(-OP, AP, bP, [], [], lP, uP, opts);

OD = bP;  AD = AP';  bD = OP;
lD = [0 0 0 0];  uD = [inf inf inf inf];
[y, ODval] = linprog(OD, -AD, -bD, [], [], lD, uD, opts);

fprintf('(b) primal : x = [%g %g], z = %g\n', x, -OPval);
fprintf('(b) dual   : y = [%g %g %g %g], w = %g\n', y, ODval);
