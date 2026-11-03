%% PRIMAL
OP = [16000 10000]
AP = [1 1;
      2 1]
bP = [400 600]
lP = [0 0]
uP = [inf inf]
[x,OPval] = linprog(-OP,AP,bP,[],[],lP,uP)
% valeur optimale = -OPval

%% DUAL
OD = bP
AD = AP'
bD = OP
lD = [0 0]
uD = [inf inf]
[y,ODval] = linprog(OD,-AD,-bD,[],[],lD,uD)