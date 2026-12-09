// Posição de um texto no SVG (o x/y de Text está obsoleto no RN-SVG)
export const at = (x: number, y: number): string => `translate(${String(x)} ${String(y)})`;
