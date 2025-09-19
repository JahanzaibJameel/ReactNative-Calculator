export const calculate = (previousValue, currentValue, operation) => {
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return '';

  let computation = 0;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '×':
      computation = prev * current;
      break;
    case '÷':
      computation = current === 0 ? 'Error' : prev / current;
      break;
    default:
      return '';
  }

  return computation.toString();
};

export const formatDisplayValue = (value) => {
  if (!value || value === 'Error') return value || '0';

  const numberString = value.replace(/,/g, '');

  if (isNaN(numberString)) return value;

  const parts = numberString.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return parts.join('.');
};
