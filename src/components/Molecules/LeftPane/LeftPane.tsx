import './LeftPane.css'

import { Play } from 'lucide-react'
import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { useSectionInViewContext } from '../../../context/SectionInViewContext'
import usePersistState from '../../../hooks/usePersistState'
import LeftPaneItem from '../../Atoms/LeftPaneItem/LeftPaneItem'

const LeftPane = () => {
    const { t } = useTranslation()
    const { leftPaneData } = useProfileDataContext()
    const { currentSectionInView } = useSectionInViewContext()
    const [leftPaneVisible, setLeftPaneVisibility] = usePersistState(
        'leftPaneVisibility',
        false
    )
    const toggleRef = useRef<HTMLButtonElement>(null)

    const closeLeftPane = () => {
        setLeftPaneVisibility(false)
        toggleRef.current?.focus({ preventScroll: true })
    }

    return (
        <nav
            aria-label={t('accessibility.toggleSectionNav')}
            className={`left-pane ${leftPaneVisible ? 'open' : 'closed'}`}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && leftPaneVisible) closeLeftPane()
            }}
        >
            <div className="left-pane-header-container">
                <div className="left-pane-header bold">
                    {t('skipToSection')}
                </div>
                <button
                    ref={toggleRef}
                    type="button"
                    className="toggle-button"
                    title={t('accessibility.toggleSectionNav')}
                    aria-label={t('accessibility.toggleSectionNav')}
                    aria-expanded={leftPaneVisible}
                    aria-controls="section-nav-menu"
                    onClick={() => setLeftPaneVisibility(!leftPaneVisible)}
                >
                    <Play className="arrow" aria-hidden="true" />
                </button>
            </div>

            <ul id="section-nav-menu" className="menu body-text grey5">
                {leftPaneData.map((leftPaneItem) => {
                    return (
                        <LeftPaneItem
                            key={leftPaneItem.id}
                            label={leftPaneItem.label}
                            isSelected={
                                currentSectionInView === leftPaneItem.class
                            }
                            sectionClass={leftPaneItem.class}
                            icon={leftPaneItem.icon}
                            onNavigate={() => {
                                if (
                                    window.matchMedia('(max-width: 768px)')
                                        .matches
                                ) {
                                    closeLeftPane()
                                }
                            }}
                        />
                    )
                })}
            </ul>
        </nav>
    )
}

export default LeftPane
export { LeftPane }
