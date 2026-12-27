import './Header.css'

import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import React, { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { useSectionInViewContext } from '../../../context/SectionInViewContext'
import { useTheme } from '../../../context/ThemeContext'
import { hashnodeBlogUrl } from '../../../helpers/hashnodeApi'

export default function Header() {
    const { t } = useTranslation()
    const { darkMode, setDarkMode } = useTheme()
    const { profileData, isLoadingProfile } = useProfileDataContext()
    const { currentSectionInView } = useSectionInViewContext()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)
    const menuId = useId()
    const menuRef = useRef<HTMLElement>(null)
    const toggleRef = useRef<HTMLButtonElement>(null)
    const features = profileData.appFeatureAvailability
    const contactTarget = features.getInTouch ? 'getInTouch' : 'contactDetails'
    const links = [
        {
            id: 'projects',
            label: t('portfolio.work'),
            enabled: features.projects,
        },
        {
            id: 'experience',
            label: t('portfolio.about'),
            enabled: features.experience,
        },
        {
            id: 'recentArticles',
            label: t('portfolio.writing'),
            enabled: features.recentArticles,
        },
    ].filter((link) => link.enabled && !isLoadingProfile)

    useEffect(() => {
        if (menuOpen) menuRef.current?.querySelector('a')?.focus()
    }, [menuOpen])

    return (
        <header className="site-header">
            <a className="skip-link" href="#portfolio-content">
                {t('portfolio.skipContent')}
            </a>
            <div className="site-header-inner">
                <Link
                    className="site-brand"
                    to="/"
                    aria-label={t('portfolio.homeLabel')}
                    onClick={() => setMenuOpen(false)}
                >
                    <span className="brand-monogram" aria-hidden="true">
                        aj<span>.</span>
                    </span>
                    <span className="brand-name">Anoop Jadhav</span>
                </Link>
                <nav
                    ref={menuRef}
                    id={menuId}
                    className={`site-navigation${menuOpen ? ' is-open' : ''}`}
                    aria-label={t('portfolio.navigation')}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            setMenuOpen(false)
                            toggleRef.current?.focus()
                        }
                    }}
                >
                    {links.map((link) => (
                        <Link
                            key={link.id}
                            to={`/#${link.id}`}
                            aria-current={
                                location.pathname === '/' &&
                                currentSectionInView === link.id
                                    ? 'location'
                                    : undefined
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    {(!features.recentArticles || isLoadingProfile) && (
                        <a
                            href={hashnodeBlogUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('portfolio.writing')}
                            <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                    )}
                    {(features.getInTouch || features.contactDetails) &&
                        !isLoadingProfile && (
                            <Link
                                className="header-contact"
                                to={`/#${contactTarget}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {t('portfolio.letsTalk')}
                                <ArrowUpRight size={16} aria-hidden="true" />
                            </Link>
                        )}
                </nav>
                <div className="header-controls">
                    <button
                        type="button"
                        className="icon-button"
                        aria-label={t(
                            darkMode
                                ? 'portfolio.switchLight'
                                : 'portfolio.switchDark'
                        )}
                        aria-pressed={darkMode}
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? (
                            <Sun size={19} aria-hidden="true" />
                        ) : (
                            <Moon size={19} aria-hidden="true" />
                        )}
                    </button>
                    <button
                        ref={toggleRef}
                        type="button"
                        className="icon-button mobile-menu-toggle"
                        aria-label={t(
                            menuOpen
                                ? 'portfolio.closeNavigation'
                                : 'portfolio.openNavigation'
                        )}
                        aria-controls={menuId}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? (
                            <X size={22} aria-hidden="true" />
                        ) : (
                            <Menu size={22} aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>
        </header>
    )
}
