function [c,ceq]=OPTcontNL(x)

% Fonction génératrice des contraintes Non Linéaires pour la routine
% de calcul d'optimisation exécutant le solver fmincon

% Contraintes non linéaires type égalité :

ceq =[x(1)^2+x(2)^2-2*x(2)]  

% Contraintes non lineaires type inégalité c(x) <=0 :
c=[]