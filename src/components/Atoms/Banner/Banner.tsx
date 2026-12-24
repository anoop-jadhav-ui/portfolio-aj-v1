import React from 'react'
import { useTranslation } from 'react-i18next'
import { useAlertBanner } from '../../../context/AlertBannerContext'
import './Banner.css'

export type BannerStatus = 'success' | 'neutral' | 'error'

const Banner = () => {
    const { t } = useTranslation()
    const { type, message, isAlertBannerVisible, hideAlertBanner } =
        useAlertBanner()

    if (!isAlertBannerVisible) return null

    return (
        <div
            className={`default-text banner ${type}-banner mb-2`}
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

export default Banner
