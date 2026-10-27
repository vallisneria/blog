import { DEFAULT_TIMEZONE, DEFAULT_TIMEZONE_LABEL } from '$lib/config';

const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: DEFAULT_TIMEZONE });
const dateTimeFormat = new Intl.DateTimeFormat('sv-SE', {
	timeZone: DEFAULT_TIMEZONE,
	dateStyle: 'short',
	timeStyle: 'short'
});

export function formatDate(date: Date): string {
	return dateFormat.format(date);
}

export function formatDateTime(date: Date): string {
	return `${dateTimeFormat.format(date)} ${DEFAULT_TIMEZONE_LABEL}`;
}
