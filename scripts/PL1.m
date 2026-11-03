f  = -[1000; 1200];          
A  = [8 4;                   
      4 6];                  
b  = [160; 120];
lb = [0; 0];                 
ub = [34; 14];              

[x, fval] = linprog(f, A, b, [], [], lb, ub);

fprintf('Tuyaux     : %.2f t\n', x(1));
fprintf('Contrepoids: %.2f t\n', x(2));
fprintf('Marge max  : %.2f EUR\n', -fval);