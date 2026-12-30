export const getFormString = (form: FormData, key: string): string => {
  const value = form.get(key);
  return typeof value === 'string' ? value : '';
};

export const sanitizeDecimalInput = (value: string) => {
  // 1. Mantém apenas números, vírgula e ponto
  const cleaned = value.replace(/[^0-9.,]/g, '');

  // 2. Separa no primeiro ponto ou vírgula e remove os seguintes
  const match = cleaned.match(/[.,]/);
  if (!match || match.index === undefined) return cleaned;

  const separator = match[0];
  const intPart = cleaned.slice(0, match.index);
  const decPart = cleaned
    .slice(match.index + 1)
    .replace(/[.,]/g, '') // remove qualquer . ou , extra
    .slice(0, 2); // opcional: trava em 2 casas decimais

  return `${intPart}${separator}${decPart}`;
};
