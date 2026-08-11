import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import calendar from 'dayjs/plugin/calendar';

dayjs.extend(relativeTime);
dayjs.extend(calendar);

export const formatRelativeTime = (isoString) => {
  const date = dayjs(isoString);
  const now = dayjs();
  const diffMinutes = now.diff(date, 'minute');
  const diffHours = now.diff(date, 'hour');
  const diffDays = now.diff(date, 'day');

  if (diffMinutes < 1) return 'now';
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;
  return date.format('MMM D');
};

export const formatMessageTime = (isoString) => dayjs(isoString).format('h:mm A');

export const formatChatListTime = (isoString) => {
  const date = dayjs(isoString);
  const now = dayjs();
  if (date.isSame(now, 'day')) return date.format('h:mm A');
  if (date.isSame(now.subtract(1, 'day'), 'day')) return 'Yesterday';
  if (now.diff(date, 'day') < 7) return date.format('ddd');
  return date.format('MM/DD/YY');
};

export const formatSectionDate = (isoString) => {
  const date = dayjs(isoString);
  const now = dayjs();
  if (date.isSame(now, 'day')) return 'Today';
  if (date.isSame(now.subtract(1, 'day'), 'day')) return 'Yesterday';
  return date.format('MMMM D, YYYY');
};

export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const formatCount = (count) => {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return `${count}`;
};

export default formatRelativeTime;
