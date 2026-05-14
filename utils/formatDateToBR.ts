export function formatDateToBR(input: string | Date): string {
  if (!input) return '';

  // Caso 1: data pura 'YYYY-MM-DD' -> não usar Date.parse
  if (typeof input === 'string') {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input);
    if (m) {
      const [, y, mo, d] = m;
      return `${d}/${mo}/${y}`;
    }
  }

  // Caso 2: ISO/Date comum -> fixar UTC na formatação para não variar o dia
  const date = input instanceof Date ? input : new Date(input);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
