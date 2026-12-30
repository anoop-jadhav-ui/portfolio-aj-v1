import './Header.css'

import { MoonStarsIcon, SunIcon } from '@phosphor-icons/react'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useTheme } from '../../../context/ThemeContext'
import { hashnodeBlogUrl } from '../../../helpers/hashnodeApi'
import useScrollPosition from '../../../hooks/useScrollPosition'
// import { ColorPickerSimple } from '../../Atoms/ColorPickerSelector/ColorPickerSelector'
import { Logo } from '../../Atoms/Logo/Logo'

export default function Header() {
    const headerRef = useRef<HTMLDivElement>(null)
    const { darkMode, setDarkMode } = useTheme()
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

    const ThemeIcon = darkMode ? MoonStarsIcon : SunIcon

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
                            <ThemeIcon
                                size={24}
                                weight="fill"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
