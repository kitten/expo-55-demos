export interface Photo {
  id: string;
  /** picsum.photos seed — deterministic image per seed */
  seed: string;
}

export function getThumbUri(seed: string, px = 600): string {
  return `https://picsum.photos/seed/${seed}/${px}/${px}`;
}

export function getFullUri(seed: string): string {
  return `https://picsum.photos/seed/${seed}/1600/1200`;
}

export const PHOTOS: Photo[] = Array.from({ length: 100 }, (_, index) => {
  return {
    id: `${index + 1}`,
    seed: `${(index + 1) * 10}`
  };
});
