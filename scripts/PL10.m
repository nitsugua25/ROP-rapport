%% PL10 - Cocktails, programme lineaire en nombres entiers
% x = [Chauncy, Black Russian, Sweet Italian, Molotov, Whisky rocks]
% Chaque cocktail = 10 cl -> volumes en cl par cocktail
f = -ones(5, 1);                       % max x1+x2+x3+x4+x5
A = [20/3  0    0    0    10;          % whisky          <= 120 cl
      0   7.5   0   20/3   0;          % vodka           <= 180 cl
      0    0   2.5  10/3   0;          % vermouth blanc  <= 160 cl
     10/3  0   2.5   0     0;          % vermouth rouge  <= 180 cl
      0    0    5    0     0;          % cognac          <=  60 cl
      0   2.5   0    0     0;          % liqueur de cafe <=  50 cl
      0    2    0   -1     0];         % Molotov >= 2 Black Russian
b = [120; 180; 160; 180; 60; 50; 0];
lb = zeros(5, 1);

opts = optimoptions('intlinprog', 'Display', 'off');
[x, fval] = intlinprog(f, 1:5, A, b, [], [], lb, [], opts);

x = round(x)'
fprintf('Nombre maximal de cocktails = %d\n', -fval);
fprintf('Volumes utilises [cl] : %s\n', mat2str(round(A(1:6,:)*x', 2)'));
