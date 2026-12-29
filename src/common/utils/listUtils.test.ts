import { MoveDirectionUtil } from '@app-types/utility';
import { moveItem } from './listUtils';

describe('moveItem', () => {
  it('moves an item one place', () => {
    const list = ['a', 'b', 'c'];

    moveItem(list, 2, MoveDirectionUtil.UP);

    expect(list).toEqual(['a', 'c', 'b']);
  });

  it('leaves an item at either end where it is', () => {
    const list = ['a', 'b'];

    moveItem(list, 0, MoveDirectionUtil.UP);
    moveItem(list, 1, MoveDirectionUtil.DOWN);

    expect(list).toEqual(['a', 'b']);
  });
});
