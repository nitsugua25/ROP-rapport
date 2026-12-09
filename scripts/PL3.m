%% PL3 - min 3x1 + 4x2
f = [3; 4];
A = [-1 -1;          % x1 + x2   >= 9   ->  -x1 - x2  <= -9
      1 -1;          % x1 - x2   <= 9
     -1 -3];         % x1 + 3x2  >= 17  ->  -x1 - 3x2 <= -17
b = [-9; 9; -17];
lb = [3; 0];         % x1 >= 3 ; x2 >= 0
ub = [Inf; 10];      % x2 <= 10

opts = optimoptions('linprog', 'Display', 'off');
[x, fval] = linprog(f, A, b, [], [], lb, ub, opts);

fprintf('x1 = %.2f ; x2 = %.2f ; z min = %.2f\n', x(1), x(2), fval);
