import { beforeEach, describe, expect, it, vi } from 'vitest'
import enUs from '../../src/api/lang/en_us.json'
import msMy from '../../src/api/lang/ms_my.json'
import taIn from '../../src/api/lang/ta_in.json'
import zhCn from '../../src/api/lang/zh_cn.json'

import {
  normalizeLangName,
  parseFromLangKey,
  setLangUpdated,
} from '../../src/api/langutil'

describe('langutil', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.spyOn(console, 'log').mockImplementation(() => {})
    setLangUpdated('english')
  })

  it('normalizes language names for matching', () => {
    expect(normalizeLangName('MANDARIN')).toBe('mandarin')
    expect(normalizeLangName('Malay')).toBe('malay')
    expect(normalizeLangName()).toBe('english')
    expect(normalizeLangName(null)).toBe('english')
  })

  it('parses text from the current language file and substitutes indexed values', () => {
    expect(parseFromLangKey('dear', 'Ada', 'Lovelace')).toBe('Dear Ada Lovelace,')
  })

  it('switches report text with setLangUpdated', () => {
    expect(setLangUpdated('malay')).toBe(true)
    expect(parseFromLangKey('title')).toBe(msMy.title)

    expect(setLangUpdated('mandarin')).toBe(true)
    expect(parseFromLangKey('title')).toBe(zhCn.title)

    expect(setLangUpdated('tamil')).toBe(true)
    expect(parseFromLangKey('title')).toBe(taIn.title)

    expect(setLangUpdated('english')).toBe(true)
    expect(parseFromLangKey('title')).toBe(enUs.title)
  })

  it('falls back to English and returns false for unknown languages', () => {
    setLangUpdated('malay')

    expect(setLangUpdated('klingon')).toBe(false)
    expect(parseFromLangKey('title')).toBe(enUs.title)
    expect(console.log).toHaveBeenCalledWith(
      'Tried to parse unknown language klingon for report!'
    )
  })
})
