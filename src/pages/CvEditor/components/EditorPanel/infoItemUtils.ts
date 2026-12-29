import type { InfoItem } from '@app-types/models';

const PLACE_LABEL_PATTERN = /location|address|city/i;

export function isPlace({ label, value }: InfoItem): boolean {
  return PLACE_LABEL_PATTERN.test(label) && value.trim() !== '';
}

export function googleMapsUrlOf(place: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.trim())}`;
}
