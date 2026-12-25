const decimal = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 });

export const formatNumber = (value: number) => decimal.format(value);
export const formatPercent = (ratio: number) => `${Math.round(ratio * 100)} %`;

// Rounds down so that 4.46 never reads as a passing 4.5.
export const formatContrast = (ratio: number) => formatNumber(Math.floor(ratio * 10) / 10);
