import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
   standalone: true,
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return '';

    const now = new Date();
    const inputDate = new Date(value);
    const diffMs = now.getTime() - inputDate.getTime();

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours   = Math.floor(minutes / 60);
    const days    = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;

    // Optional: fallback to full date after 7 days
    return inputDate.toLocaleDateString();
  }

}
