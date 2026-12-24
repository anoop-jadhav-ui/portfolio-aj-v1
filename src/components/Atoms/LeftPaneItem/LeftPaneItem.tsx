import React from 'react'
import './LeftPaneItem.css'
interface LeftPaneMenuItemProps {
    label: string
    isSelected: boolean
    sectionClass: string
    icon: React.ReactNode
}
const LeftPaneItem = ({
    label,
    isSelected,
    sectionClass,
    icon,
}: LeftPaneMenuItemProps) => {
    const scrollIntoSectionView = (): void => {
        const element = document.getElementsByClassName(`${sectionClass}`)
        if (element[0]) {
            element[0].scrollIntoView({
                behavior: 'smooth',
                block: 'start',
                inline: 'nearest',
            })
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
