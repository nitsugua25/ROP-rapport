%% Exo 9 : raffinerie, version entière
OP = [8.1 9.8];
AP = [0.80 0.44;
      0.05 0.10;
      0.10 0.36];
bP = [24000 2000 6000];
lP = [0 0];
uP = [inf inf];

opts = optimoptions('intlinprog','RelativeGapTolerance',0,'AbsoluteGapTolerance',0);
[x,OPval] = intlinprog(-OP,[1 2],AP,bP,[],[],lP,uP,opts)
% intcon = [1 2] : x1 et x2 sont entières
% profit = -OPval