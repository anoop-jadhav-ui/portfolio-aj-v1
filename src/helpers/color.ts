export type Color = {
    light: string
    main: string
    dark: string
}
export const primaryColorList: Color[] = [
    {
        light: '#FF8A8C',
        main: '#FF565A',
        dark: '#E24246',
    },
    {
        light: '#7CABF0',
        main: '#488CF2',
        dark: '#3671CA',
    },
    {
        light: '#D887F8',
        main: '#C657F2',
        dark: '#A143C7',
    },
    {
        light: '#FF9BE0',
        main: '#FF57CC',
        dark: '#D746AB',
    },
]

const LIGHT_SURFACE = '#f4f4f5'
const MIN_TEXT_CONTRAST = 4.6

const toRgb = (hex: string): [number, number, number] => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
]

const toHex = (rgb: number[]) =>
    `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`

const luminance = (rgb: number[]) => {
    const [r, g, b] = rgb.map((v) => {
        const channel = v / 255
        return channel <= 0.04045
            ? channel / 12.92
            : ((channel + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrastRatio = (foreground: string, background: string) => {
    const a = luminance(toRgb(foreground))
    const b = luminance(toRgb(background))
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/**
 * Darkens a brand colour, keeping its hue, until it reads as text on the
 * light theme's surfaces (WCAG AA for normal text).
 */
export const accessibleOnLight = (hex: string, extraDarkening = 1) => {
    const base = toRgb(hex)
    let scale = 1
    let candidate = hex
    while (
        scale > 0.3 &&
        contrastRatio(candidate, LIGHT_SURFACE) < MIN_TEXT_CONTRAST
    ) {
        scale -= 0.01
        candidate = toHex(base.map((v) => v * scale))
    }
    return toHex(toRgb(candidate).map((v) => v * extraDarkening))
}

export const getThemeAccent = (color: Color, darkMode: boolean): Color =>
    darkMode
        ? color
        : {
              light: color.light,
              main: accessibleOnLight(color.main),
              dark: accessibleOnLight(color.main, 0.88),
          }
