const escapeCSVField = (field) => {
  if (field == null) return '';
  
  const stringField = String(field);
  
  // If field contains comma, quote, or newline, wrap in quotes and escape internal quotes
  if (stringField.includes(',') || stringField.includes('"') || stringField.includes('\n')) {
    return `"${stringField.replace(/"/g, '""')}"`;
  }
  
  return stringField;
};

const convertToCSV = (data, headers) => {
  if (!data || data.length === 0) {
    return '';
  }

  // Create CSV header row
  const headerRow = headers.map(header => escapeCSVField(header)).join(',');
  
  // Create CSV data rows
  const dataRows = data.map(row => {
    return headers.map(header => {
      const value = row[header] || '';
      return escapeCSVField(value);
    }).join(',');
  });

  return [headerRow, ...dataRows].join('\n');
};

const downloadCSVFile = (csvContent, filename) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

export const exportToCSV = (data, filename = 'leetcode-stats') => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  const headers = ['questionNumber', 'questionName', 'difficulty', 'status'];
  const csvContent = convertToCSV(data, headers);
  
  const timestamp = new Date().toISOString().split('T')[0];
  const csvFilename = `${filename}-${timestamp}.csv`;
  
  downloadCSVFile(csvContent, csvFilename);
};

export const exportStatsToCSV = (data, username) => {
  const processedData = data.map(item => ({
    'Question Number': item.questionNumber,
    'Question Name': item.questionName,
    'Difficulty Level': item.difficulty,
    'Status': item.status,
    'LeetCode URL': `https://leetcode.com/problems/${item.titleSlug}/`
  }));

  const headers = ['Question Number', 'Question Name', 'Difficulty Level', 'Status', 'LeetCode URL'];
  const csvContent = convertToCSV(processedData, headers);
  
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `leetcode-stats-${username}-${timestamp}.csv`;
  
  downloadCSVFile(csvContent, filename);
};