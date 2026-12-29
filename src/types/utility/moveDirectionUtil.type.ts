// How far an item's index changes when it moves one place.
export const MoveDirectionUtil = {
  UP: -1,
  DOWN: 1,
} as const;
export type MoveDirectionUtil = (typeof MoveDirectionUtil)[keyof typeof MoveDirectionUtil];
