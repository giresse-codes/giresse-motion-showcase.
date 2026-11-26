/**
 * CSS matrix3d qui projette un rectangle (0,0)-(w,h) sur un quadrilatère
 * [haut-gauche, haut-droit, bas-droit, bas-gauche]. À utiliser avec
 * transform-origin: 0 0 et position absolue en (0,0).
 */
export const matrice3dVersQuad = (
  w: number,
  h: number,
  q: [number, number][],
): string => {
  const src: [number, number][] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = q[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  // Gauss
  const n = 8;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    [b[c], b[p]] = [b[p], b[c]];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = A[r][c] / A[c][c];
      for (let j = c; j < n; j++) A[r][j] -= k * A[c][j];
      b[r] -= k * b[c];
    }
  }
  const hh = b.map((v, i) => v / A[i][i]);
  const [a, bb, c, d, e, f, g, hv] = hh;
  return `matrix3d(${[a, d, 0, g, bb, e, 0, hv, 0, 0, 1, 0, c, f, 0, 1].join(",")})`;
};
