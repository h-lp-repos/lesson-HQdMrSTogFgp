import { hello } from '../src/hello';

describe('hello', () => {
  it('returns greeting', () => {
    expect(hello()).toBe('Hello Vector Search');
  });
});
