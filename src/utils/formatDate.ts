export function formatDate(date: Date) {
  if (!(date instanceof Date)) {
    throw new Error('O parâmetro precisa ser uma instância de Date');
  }

  const formattedDate = date.toLocaleString('pt-BR', {
    hour: '2-digit', 
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).replace(',', '');

  return formattedDate;
}