/**
 * Converte string de moeda BR ("R$ 15.000,99") para string normalizada "15000.99"
 * Retorna '' se não conseguir parsear.
 */
export function unformatCurrencyBRToString(
  value: string | number | null | undefined,
): string {
  if (value === null || value === undefined) return '';

  // já é number? normaliza com 2 casas
  if (typeof value === 'number' && isFinite(value)) {
    return value.toFixed(2); // "15000.99"
  }

  const str = String(value).trim();
  if (!str) return '';

  // Remove "R$", espaços, e separadores de milhar; troca vírgula decimal por ponto
  // Ex.: "R$ 15.000,99" -> "15000.99"
  const normalized = str
    .replace(/[R$\s]/g, '') // remove "R$" e espaços
    .replace(/\./g, '') // remove separador de milhar
    .replace(',', '.'); // vírgula decimal -> ponto

  // Mantém apenas dígitos, ponto e sinal
  const cleaned = normalized.replace(/[^0-9.-]/g, '');

  // Validação simples: deve ter ao menos um dígito
  if (!/[0-9]/.test(cleaned)) return '';

  // Parse seguro
  const num = Number(cleaned);
  if (!isFinite(num)) return '';

  return num.toFixed(2); // garante "xx.yy"
}

/**
 * Versão que retorna number. Retorna null quando inválido.
 */
export function unformatCurrencyBRToNumber(
  value: string | number | null | undefined,
): number | null {
  const s = unformatCurrencyBRToString(value);
  return s ? Number(s) : null;
}
