import React, { createContext, ReactNode, useContext, useEffect } from 'react'
import { isMobile as isDeviceMobile } from 'react-device-detect'
import { Color, getThemeAccent, primaryColorList } from '../helpers/color'
import usePersistState from '../hooks/usePersistState'

interface ThemeContextType {
    darkMode: boolean
    setDarkMode: (mode: boolean) => void

    currentPrimaryColor: Color
    setPrimaryColor: (color: Color) => void

    isMobile: boolean
}

export const ThemeContext = createContext<ThemeContextType>(
    {} as ThemeContextType
)
export const useTheme = () => useContext(ThemeContext)

const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
    const [currentPrimaryColor, setPrimaryColor] = usePersistState<Color>(
        'primaryColor',
        primaryColorList[0]
    )

    const [darkMode, setDarkMode] = usePersistState<boolean>('darkMode', true)
    useEffect(() => {
        document.body.classList.toggle('dark', !!darkMode)
        document.body.classList.toggle('light', !darkMode)
    }, [darkMode])

    useEffect(() => {
        const accent = getThemeAccent(currentPrimaryColor, !!darkMode)
        document.body.style.setProperty('--primary-color', accent.main)
        document.body.style.setProperty('--primary-color-dark', accent.dark)
        document.body.style.setProperty('--primary-color-light', accent.light)
        document.body.style.setProperty(
            '--color-primary',
            accent.main
        )
        document.body.style.setProperty(
            '--color-primary-hover',
            accent.dark
        )
        document.body.style.setProperty(
            '--color-primary-foreground',
            darkMode ? '#18181b' : '#fafafa'
        )
    }, [currentPrimaryColor, darkMode])

    return (
        <ThemeContext.Provider
            value={{
                darkMode: !!darkMode,
                setDarkMode,
                isMobile: isDeviceMobile,
                currentPrimaryColor,
                setPrimaryColor,
            }}
        >
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeContextProvider
