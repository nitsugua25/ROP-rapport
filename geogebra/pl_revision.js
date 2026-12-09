// Valeurs a entrer dans le modele Programmation_lineaire.ggb pour les PL a 2 variables des documents de revision
// (meme format que la liste PL de exporter_saisie.js). Les exercices E3, E4 et E9 sont a faire soi-meme :
// leurs valeurs servent a verifier le dessin.
module.exports = [
  { ex: 'GREEN (x2 ; x3)', sens: 'min', obj: [200, 400], c: [[0.36, 0.9, 2.7, '>=']], v: [[6, '<=']], h: [[4, '<=']] },
  { ex: 'FUEL (a ; b)', sens: 'min', obj: [3, 1], c: [[1, 1, 3500, '>='], [1, 1, 7000, '<=']], v: [[4500, '<=']], h: [[3000, '<=']] },
  { ex: 'DUAL3D (y1 ; y2)', sens: 'min', obj: [3, 5], c: [[2, 1, 3, '>='], [2, 2, 5, '>='], [1, 4, 4, '>=']], v: [], h: [] },
  { ex: 'M_PL', sens: 'max', obj: [5, 4], c: [[6, 4, 24, '<='], [1, 2, 6, '<='], [-1, 1, 1, '<=']], v: [], h: [[2, '<=']] },
  { ex: 'M_SIMPLEXE', sens: 'max', obj: [3, 5], c: [[3, 2, 18, '<=']], v: [[4, '<=']], h: [[6, '<=']] },
  { ex: 'M_DUAL_P', sens: 'max', obj: [3, 2], c: [[1, 1, 4, '<='], [1, 3, 6, '<=']], v: [[3.5, '<=']], h: [] },
  { ex: 'M_PLNE (relaxation)', sens: 'max', obj: [5, 4], c: [[6, 4, 24, '<='], [1, 2, 6, '<=']], v: [], h: [] },
  { ex: 'E3 (a faire)', sens: 'max', obj: [2, 3], c: [[1, 1, 6, '<='], [1, 3, 12, '<='], [2, 1, 10, '<=']], v: [], h: [] },
  { ex: 'E4 dual (a faire)', sens: 'min', obj: [8, 9], c: [[1, 2, 4, '>='], [2, 1, 6, '>='], [1, 3, 5, '>=']], v: [], h: [] },
  { ex: 'E9 primal (a faire)', sens: 'min', obj: [2, 3], c: [[1, 1, 4, '>='], [1, 3, 6, '>=']], v: [], h: [] },
  { ex: 'E9 dual (a faire)', sens: 'max', obj: [4, 6], c: [[1, 1, 2, '<='], [1, 3, 3, '<=']], v: [], h: [] },
];
