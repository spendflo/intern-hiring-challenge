function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

function calculateTotalSpend(contracts) {
  let total = 0;

  for (const contract of contracts) {
    total += contract.totalCost.amount;
  }

  return {
    amount: total,
    currency: 'USD',
    formatted: formatCurrency(total, 'USD'),
  };
}

function prorateCost(annualCost, startDate, endDate) {
  const msInYear = 365.25 * 24 * 60 * 60 * 1000;
  const periodMs = endDate.getTime() - startDate.getTime();
  const fraction = periodMs / msInYear;
  return Math.round(annualCost * fraction * 100) / 100;
}

module.exports = { formatCurrency, calculateTotalSpend, prorateCost };
