/** Retorna o primeiro caminho de imagem informado (ou null). */
export function resolveImage(...candidates: string[]): string | null {
  return candidates.find(Boolean) ?? null;
}
