export const formatNumber = (value: number, digits = 2) => Number.isInteger(value) ? String(value) : value.toFixed(digits)
