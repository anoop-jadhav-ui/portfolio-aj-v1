import React from 'react'
import './LeftPaneItem.css'
interface LeftPaneMenuItemProps {
    label: string
    isSelected: boolean
    sectionClass: string
    icon: React.ReactNode
    onNavigate: () => void
}
const LeftPaneItem = ({
    label,
    isSelected,
    sectionClass,
    icon,
    onNavigate,
}: LeftPaneMenuItemProps) => {
    const scrollIntoSectionView = (): void => {
        const element = document.getElementsByClassName(sectionClass)[0]
        if (element) {
            element.scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                    .matches
                    ? 'instant'
                    : 'smooth',
                block: 'start',
                inline: 'nearest',
            })
            onNavigate()
        }
    }
    return (
        <li className={`left-pane-item grey3 ${isSelected ? 'selected' : ''}`}>
            <button
                type="button"
                aria-current={isSelected ? 'true' : undefined}
                onClick={scrollIntoSectionView}
            >
                {icon}
                {label}
            </button>
        </li>
    )
}

export default LeftPaneItem
