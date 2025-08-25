export function getTimeAgo(timeStr: string): string { 
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);

  if (modifier === 'PM' && hours !== 12) hours += 12;
  if (modifier === 'AM' && hours === 12) hours = 0;

  const now = new Date();
  const messageDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes
  );

  const diffMs: number = now.getTime() - messageDate.getTime();
  const seconds: number = Math.floor(diffMs / 1000);
  const minutesDiff: number = Math.floor(seconds / 60);
  const hoursDiff: number = Math.floor(minutesDiff / 60);
  const daysDiff: number = Math.floor(hoursDiff / 24);

  if (seconds < 60) return 'Just now';
  if (minutesDiff < 60) return `${minutesDiff} min ago`;
  if (hoursDiff < 24) return `${hoursDiff}h ago`;
  return `${daysDiff}d ago`;
}

