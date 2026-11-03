f = [3; 4];

A = [-1 -1;      
      1 -1;      
     -1 -3];     
b = [-9; 9; -17];

lb = [3; 0];     
ub = [Inf; 10];  

[x, fval, exitflag] = linprog(f, A, b, [], [], lb, ub);

fprintf('x1 = %.2f, x2 = %.2f, Z = %.2f\n', x(1), x(2), fval);