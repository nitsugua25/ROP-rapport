%% PRIMAL
OP = [10 24]
AP=[1 1;1 4;2 4]
bP=[2 4 5]
lP=[0 0]
uP=[inf inf]
[x,OPval]=linprog(-OP,AP,bP,[],[],lP,uP)
% line prog recherche un minimum ne pas oublier le - devant OP

%% DUAL
OD = bP
AD = AP'
bD = OP
lD = [0 0 0]
uD = [inf inf inf]
[y,ODval]=linprog(OD,-AD,-bD,[],[],lD,uD)
% - devant le AD et bD car faut inverser le sens in a un plus grand que il
% faut un plus petit que
