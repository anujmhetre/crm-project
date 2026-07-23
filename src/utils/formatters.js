export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  } catch (e) {
    return dateString;
  }
};

export const getStatusBadgeClass = (status) => {
  switch (status?.toLowerCase()) {
    case 'active':
    case 'won':
    case 'completed':
    case 'qualified':
      return 'badge-success';
    case 'pending':
    case 'negotiation':
    case 'proposal sent':
    case 'contacted':
    case 'medium':
      return 'badge-warning';
    case 'high':
    case 'lost':
    case 'inactive':
      return 'badge-danger';
    case 'new':
    case 'open':
    case 'low':
    default:
      return 'badge-primary';
  }
};
