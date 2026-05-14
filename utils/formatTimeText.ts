export const formatTime = (value?: string) => {
  if (!value) return '';

  return value
    .replace(/\D/g, '')
    .slice(0, 4)
    .replace(/^(\d{2})(\d)/, '$1:$2')
    .replace(/(\d{2})(\d{1,2})$/, '$1:$2');
};
