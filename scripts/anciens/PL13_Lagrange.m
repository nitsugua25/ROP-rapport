%% PL 13 - Resolution par la methode des multiplicateurs de Lagrange
% Hypothese : P appartient au segment [AB].
% A=(0,0), B=(10,0), C=(10,3), coordonnees en km.
% Objectif f(x,y) = 400000*AP + 500000*PC.
% Contrainte g(x,y)=y=0 ; bornes 0 <= x <= 10.
% Lagrangien : L(x,y,lambda) = f(x,y) + lambda*y.

% A l'interieur de [AB], la condition d/dx L = 0 donne :
% 400000 - 500000*(10-x)/sqrt((10-x)^2+9) = 0.
% En posant t=10-x, on obtient t/sqrt(t^2+9)=0.8, donc t=4 et x=6.
x_opt = 6;
y_opt = 0;

AP = sqrt(x_opt^2 + y_opt^2);
PC = sqrt((10 - x_opt)^2 + (3 - y_opt)^2);
cout_opt = 400000 * AP + 500000 * PC;

% Multiplicateur pour la convention L=f+lambda*g, determine par dL/dy=0.
df_dy = 400000 * y_opt / AP + ...
        500000 * (y_opt - 3) / PC;
lambda_opt = -df_dy;

fprintf('Point pivot optimal P = (%.2f, %.2f) km\n', x_opt, y_opt);
fprintf('Distance AP : %.2f km\n', AP);
fprintf('Distance PC : %.2f km\n', PC);
fprintf('Cout minimal : %.2f euros\n', cout_opt);
fprintf('Multiplicateur de Lagrange lambda : %.2f euros/km\n', lambda_opt);
