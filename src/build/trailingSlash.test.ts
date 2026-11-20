import { describe, expect, it } from 'vitest';

import { slashDataFile, withTrailingSlash } from './trailingSlash';

describe('withTrailingSlash', () => {
  it.each([
    ['/accessibility', '/accessibility/'],
    ['/glossary#adhd', '/glossary/#adhd'],
    ['/accessibility?topic=design', '/accessibility/?topic=design'],
    ['/accessibility/highlights/dark-mode', '/accessibility/highlights/dark-mode/'],
  ])('adds the slash to a page on this site: %s', (to, expected) => {
    expect(withTrailingSlash(to)).toBe(expected);
  });

  it.each([
    ['the home page', '/'],
    ['a page that already has one', '/about/'],
    ['a link within the page', '#whats-in-it'],
    ['a file', '/files/accessibility/infographics/adhd.pdf'],
    ['another site', 'https://example.com/page'],
    ['another site without its scheme', '//example.com/page'],
  ])('leaves %s alone', (_, to) => {
    expect(withTrailingSlash(to)).toBe(to);
  });
});

describe('slashDataFile', () => {
  it('copies a page’s data to where React Router looks when its address ends in a slash', () => {
    expect(slashDataFile('accessibility.data')).toBe('accessibility/_.data');
    expect(slashDataFile('accessibility/highlights/dark-mode.data')).toBe(
      'accessibility/highlights/dark-mode/_.data',
    );
  });

  it('leaves the home page’s data, other files, and data for files alone', () => {
    expect(slashDataFile('_.data')).toBeUndefined();
    expect(slashDataFile('accessibility/_.data')).toBeUndefined();
    expect(slashDataFile('index.html')).toBeUndefined();
    expect(slashDataFile('search.json.data')).toBeUndefined();
  });
});
