const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

// "2026-09" or "2026-09-14" -> "Sep 2026". Anything else is returned unchanged.
export function formatMonth(value: string): string {
  const match = /^(\d{4})-(\d{2})/.exec(value);
  const month = match ? MONTHS[Number(match[2]) - 1] : undefined;
  return match && month ? `${month} ${match[1]}` : value;
}

export function formatPeriod(data: {
  start: string;
  end?: string;
  present?: boolean;
}): string {
  const end = data.present ? 'Present' : formatMonth(data.end ?? '');
  return `${formatMonth(data.start)} - ${end}`;
}
