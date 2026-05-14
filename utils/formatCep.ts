export const formatCep = (value: string): string => {
  const digits = value.replace(/\D/g, '');
  return digits.replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9); // limita a 9 caracteres com o hífen
};
