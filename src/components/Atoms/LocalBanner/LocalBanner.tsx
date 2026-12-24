import React from 'react'
import { useLocaleAlertBanner } from '../../../context/LocalAlertBannerContext'
import DismissButton from '../DismissButton/DismissButton'
import './LocalBanner.css'

const LocalBanner = () => {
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
            <DismissButton onClick={hideAlertBanner} />
        </div>
    )
}

export default LocalBanner
