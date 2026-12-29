import type { MoveDirectionUtil } from '@app-types/utility';

// Moves an item one place, in the list itself: only for drafts. An item at either end stays put.
export function moveItem<Item>(list: Item[], index: number, direction: MoveDirectionUtil): void {
  const target = index + direction;

  if (target < 0 || target >= list.length) return;

  [list[index], list[target]] = [list[target], list[index]];
}
