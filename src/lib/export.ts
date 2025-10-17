export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string,
  columns?: { key: keyof T; label: string }[]
) {
  if (!data || data.length === 0) {
    return;
  }

  // Se não passar colunas, usa todas as chaves do primeiro objeto
  const cols = columns || Object.keys(data[0]).map(key => ({ key, label: key }));

  // Cabeçalho
  const header = cols.map(col => col.label).join(',');

  // Linhas
  const rows = data.map(row =>
    cols
      .map(col => {
        const value = row[col.key];
        // Escapa vírgulas e quebras de linha
        const stringValue = String(value ?? '');
        return stringValue.includes(',') || stringValue.includes('\n')
          ? `"${stringValue.replace(/"/g, '""')}"`
          : stringValue;
      })
      .join(',')
  );

  const csv = [header, ...rows].join('\n');

  // Cria e baixa o arquivo
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
