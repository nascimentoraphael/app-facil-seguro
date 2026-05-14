export function formatCurrency(value: string | number): string {
  if (value === null || value === undefined) return '';

  // Converte para string
  const strValue = String(value);

  // Remove tudo que não for número
  const numeric = strValue.replace(/\D/g, '');

  // Se vazio após limpar, volta string vazia
  if (numeric.length === 0) return '';

  // Divide entre reais e centavos
  const intPart = numeric.slice(0, -2) || '0';
  const decimalPart = numeric.slice(-2);

  // Formata parte inteira com pontos
  const formattedInt = Number(intPart).toLocaleString('pt-BR');

  return `R$ ${formattedInt},${decimalPart}`;
}
