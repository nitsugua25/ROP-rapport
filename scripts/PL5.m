%% PL5 - Circuits integres sur les machines A, B, C
% x(1), x(2) : nombre de circuits 1 et 2
f  = -[100; 80];           % max 100x1 + 80x2
A  = [10  5;               % machine A
       5  5;               % machine B
       5 15];              % machine C
b  = [50; 35; 80];
lb = [0; 0];

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, [], [], lb, [], opts);

fprintf('x1 = %.2f ; x2 = %.2f ; gain max = %.2f\n', x(1), x(2), -fval);
fprintf('Temps utilises A, B, C : %.1f %.1f %.1f\n', A*x);
