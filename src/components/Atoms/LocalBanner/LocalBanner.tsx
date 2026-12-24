import React from 'react'
import { useTranslation } from 'react-i18next'
import { useLocaleAlertBanner } from '../../../context/LocalAlertBannerContext'
import './LocalBanner.css'

const LocalBanner = () => {
    const { t } = useTranslation()
    const { type, message, isAlertBannerVisible, hideAlertBanner } =
        useLocaleAlertBanner()

    if (!isAlertBannerVisible) return null

    return (
        <div
            className={`default-text local-banner ${type}-banner mb-2`}
            role="alertdialog"
            data-testid="banner"
        >
            <div className="banner-text" role="alert">
                {message}
            </div>
            <button
                type="button"
                className="cross"
                aria-label={t('accessibility.dismissMessage')}
                onClick={hideAlertBanner}
            />
        </div>
    )
}

export default LocalBanner
