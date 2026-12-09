%% 
f=[1 1 1 1] %% ou f=ones(1,4)
A=[1 -1 0 0; 0 1 0 -1; 0 1 -1 0;0 0 1 -1]
b=[-3 -7 -4 -5]
lb=[0 0 0 0] %% ou lb=zero(1,4)
ub=[inf inf inf inf] %% ou ub=inf(1,4)
[x,fval]=linprog(f,A,b,[],[],lb,ub)
g=[-1 -1 -1 4]
[y,gval]=linprog(g,A,b,[],[],lb,ub)

%% PERT COST
h=[0 0 0 900 -800 -200 -800 -400]
bc=[zeros(1,4)]
Ac=[A , eye(4)]
lbc=[zeros(1,4) 1 3 2 2]
ubc=[inf(1,4) 3 7 4 5]
[z,hval]=linprog(h,Ac,bc,[],[],lbc,ubc)
disp('Optimal solution:')
disp(x)
disp(['Minimum objective value: ', num2str(fval)])
disp('Second optimization solution:')
disp(y)
disp(['Minimum objective value: ', num2str(gval)])
disp(z)
