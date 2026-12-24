import './Header.css'

import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { DarkModeSwitch } from 'react-toggle-dark-mode'
import { useTheme } from '../../../context/ThemeContext'
import { hashnodeBlogUrl } from '../../../helpers/hashnodeApi'
import useScrollPosition from '../../../hooks/useScrollPosition'
// import { ColorPickerSimple } from '../../Atoms/ColorPickerSelector/ColorPickerSelector'
import { Logo } from '../../Atoms/Logo/Logo'

const noop = () => undefined

export default function Header() {
    const headerRef = useRef<HTMLDivElement>(null)
    const { darkMode, setDarkMode, isMobile } = useTheme()
    const { scrollPosition } = useScrollPosition()
    const { t } = useTranslation()

    const [isOverlayHeader, setIsOverlayHeader] = useState(false)

    useEffect(() => {
        if (headerRef.current) {
            setIsOverlayHeader(
                headerRef.current.getBoundingClientRect().bottom <
                    scrollPosition
            )
        }
    }, [scrollPosition])

    const toDarkMode = () => {
        setDarkMode(!darkMode)
    }

    return (
        <div
            className={`header ${isOverlayHeader ? 'overlayHeader' : ''}`}
            ref={headerRef}
        >
            <div className="header-wrapper">
                <Logo />
                <div className="menu">
                    <div className="menuItem selected">
                        <Link to="/"> {t('home')}</Link>
                    </div>
                    <div className="menuItem">
                        <a
                            href={hashnodeBlogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('blogs')}
                        </a>
                    </div>
                    {/* 
                    <div className="menuItem">
                        <ColorPickerSelector />
                    </div> */}
                    <div className="menuItem">
                        <button
                            type="button"
                            className="darkModeSwitch"
                            title={t('accessibility.toggleTheme')}
                            aria-label={t('accessibility.toggleTheme')}
                            aria-pressed={darkMode}
                            onClick={toDarkMode}
                        >
                            <DarkModeSwitch
                                checked={darkMode}
                                onChange={noop}
                                size={isMobile ? 20 : 28}
                                sunColor="var(--primary-color)"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
