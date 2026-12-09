
% OSC : problèmes non-linéaires multidimensionnels sous contraintes

% Soit à résoudre le problème non linéaire suivant :
% MAX 4.x1 + 6.x2
% SCQ x1^2 + x2^2 = 13

x0=[0 0]  % valeurs initiales pour le calcul de la solution x1 et x2 

lb=[0 0]   % bornes inférieures de la solution

ub=[]   % bornes supérieures de la solution

Aeq=[] ; Beq=[]  % contraintes linéaires type égalité

A=[] ; B=[]      % contraintes linéaires type inégalité

obj=@(x) -x(1)-x(2) % fonction objectif adaptée à la minimisation

% Calcul de l'optimum sous contraintes avec le solver fmincon
% La fonction OPTcontNL21 définie hors script tient compte des contraintes
% non linéaires types égalité et inégalité

[x,fval] = fmincon(obj,x0,A,B,Aeq,Beq,lb,ub,@OPTcontNL21)

