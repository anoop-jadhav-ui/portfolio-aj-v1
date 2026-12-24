import { describe, expect, it } from 'vitest'
import { contrastRatio, getThemeAccent, primaryColorList } from './color'

describe('getThemeAccent', () => {
    it('keeps the brand accent in the dark theme', () => {
        expect(getThemeAccent(primaryColorList[0], true)).toBe(
            primaryColorList[0]
        )
    })

    it.each(primaryColorList)(
        'makes $main readable as text on light surfaces',
        (color) => {
            const { main, dark } = getThemeAccent(color, false)

            expect(contrastRatio(main, '#fafafa')).toBeGreaterThanOrEqual(4.5)
            expect(contrastRatio(main, '#f4f4f5')).toBeGreaterThanOrEqual(4.5)
            expect(contrastRatio('#fafafa', main)).toBeGreaterThanOrEqual(4.5)
            expect(dark).not.toBe(main)
        }
    )
})
