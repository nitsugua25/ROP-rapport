%% Execute PL1 a PL19 et les scripts de graphes, sauvegarde les sorties
dossier = fileparts(mfilename('fullpath'));
cd(dossier);
if ~exist(fullfile('..', 'resultats'), 'dir'), mkdir(fullfile('..', 'resultats')); end
for n = 1:19
    nom = sprintf('PL%d', n);
    sortie = executer(nom);
    fid = fopen(fullfile('..', 'resultats', [nom '.txt']), 'w');
    fprintf(fid, '%s', sortie);  fclose(fid);
    fprintf('===== %s =====\n%s\n', nom, sortie);
    if exist([nom '_graphe.m'], 'file')
        executer([nom '_graphe']);  close all;
    end
end

function s = executer(nom)
s = evalc(nom);
end
