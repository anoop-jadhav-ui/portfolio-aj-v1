import React from 'react'
import { useTranslation } from 'react-i18next'
import './DismissButton.css'

interface DismissButtonProps {
    onClick: () => void
}

const DismissButton = ({ onClick }: DismissButtonProps) => {
    const { t } = useTranslation()

    return (
        <button
            type="button"
            className="dismiss-button"
            aria-label={t('accessibility.dismissMessage')}
            onClick={onClick}
        />
    )
}

export default DismissButton
