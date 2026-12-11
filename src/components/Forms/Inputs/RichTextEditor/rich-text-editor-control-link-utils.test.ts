import {
  isValidHref,
  normalizeHref,
} from './rich-text-editor-control-link-utils'

describe('normalizeHref', () => {
  it('returns an empty string for empty input', () => {
    expect(normalizeHref('')).toBe('')
    expect(normalizeHref('   ')).toBe('')
  })

  it('keeps absolute http and https URLs as entered', () => {
    expect(normalizeHref('https://www.wri.org/')).toBe('https://www.wri.org/')
    expect(normalizeHref('http://example.org')).toBe('http://example.org')
  })

  it('keeps mailto and tel schemes as entered', () => {
    expect(normalizeHref('mailto:hello@example.org')).toBe(
      'mailto:hello@example.org',
    )
    expect(normalizeHref('tel:+1234567890')).toBe('tel:+1234567890')
  })

  it('is case-insensitive about the scheme', () => {
    expect(normalizeHref('HTTPS://www.wri.org')).toBe('HTTPS://www.wri.org')
    expect(normalizeHref('MAILTO:hello@example.org')).toBe(
      'MAILTO:hello@example.org',
    )
  })

  it('trims surrounding whitespace before normalizing', () => {
    expect(normalizeHref('  www.wri.org  ')).toBe('http://www.wri.org')
  })

  it('prefixes scheme-less values with http://', () => {
    expect(normalizeHref('www.wri.org')).toBe('http://www.wri.org')
    expect(normalizeHref('example.org/research')).toBe(
      'http://example.org/research',
    )
  })
})

describe('isValidHref', () => {
  it('accepts http and https URLs', () => {
    expect(isValidHref('http://example.org')).toBe(true)
    expect(isValidHref('https://www.wri.org/research')).toBe(true)
  })

  it('accepts mailto and tel links without URL parsing', () => {
    expect(isValidHref('mailto:hello@example.org')).toBe(true)
    expect(isValidHref('tel:+1234567890')).toBe(true)
  })

  it('rejects unsupported protocols', () => {
    expect(isValidHref('ftp://example.org')).toBe(false)
    // eslint-disable-next-line no-script-url
    expect(isValidHref('javascript:alert(1)')).toBe(false)
    expect(isValidHref('data:text/plain,hello')).toBe(false)
  })

  it('rejects values that are not parseable URLs', () => {
    expect(isValidHref('http://')).toBe(false)
    expect(isValidHref('not a url')).toBe(false)
    expect(isValidHref('')).toBe(false)
  })
})
