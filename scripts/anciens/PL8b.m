%% PRIMAL
OP = [6 4]
AP = [ 4    5;
      -0.5 -1;
       4    1;
      -2   -1]
bP = [15 -1 12 -2]
lP = [0 0]
uP = [inf inf]
[x,OPval] = linprog(-OP,AP,bP,[],[],lP,uP)
% linprog minimise : le - devant OP, et la vraie valeur optimale est -OPval

%% DUAL
OD = bP
AD = AP'
bD = OP
lD = [0 0 0 0]
uD = [inf inf inf inf]
[y,ODval] = linprog(OD,-AD,-bD,[],[],lD,uD)
% dual d'un max avec contraintes <= : min bP'y sous AP'y >= OP, y >= 0
% -AD et -bD pour passer du >= au <=    