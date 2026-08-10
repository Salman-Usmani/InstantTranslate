import { resolveRouteState } from '../src/app/launch';

describe('resolveRouteState', () => {
  it('parses details deep links from intent URLs', () => {
    expect(resolveRouteState('intent://details?query=hello%20world')).toEqual({
      detailsQuery: 'hello world',
    });
  });

  it('parses details deep links from standard instanttranslate URLs', () => {
    expect(resolveRouteState('instanttranslate://details?query=bonjour')).toEqual({
      detailsQuery: 'bonjour',
    });
  });
});
