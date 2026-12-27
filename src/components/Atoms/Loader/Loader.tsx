import './Loader.css'
import '../../Organisms/Summary/Summary.css'
import React from 'react'

interface LoaderProps {
    /** Announced to assistive tech; the panel variant also shows it. */
    message?: string
    /** `profile` matches the hero layout; `panel` is a single block. */
    variant?: 'profile' | 'panel'
}

const Loader = ({ message = '', variant = 'profile' }: LoaderProps) => (
    <div
        className={`loader loader-${variant}`}
        role="status"
        aria-busy="true"
        aria-live="polite"
    >
        {variant === 'profile' ? (
            <>
                <span className="loader-label">{message}</span>
                <div
                    className="summary-section summary-mobile"
                    aria-hidden="true"
                >
                    <div className="mainlogo-wrapper">
                        <div className="mainlogo loader-portrait" />
                    </div>
                    <div className="hello loader-line" />
                    <div className="main-title h1 loader-line" />
                    <div className="summary-text">
                        <div className="loader-line" />
                        <div className="loader-line" />
                        <div className="loader-line" />
                        <div className="loader-line" />
                        <div className="loader-line" />
                        <div className="loader-line" />
                        <div className="loader-line" />
                    </div>
                    <div className="summary-buttons">
                        <div className="loader-button" />
                        <div className="loader-button" />
                    </div>
                </div>
            </>
        ) : (
            <div className="loader-block">{message}</div>
        )}
    </div>
)

export default Loader
