import './Loader.css'
import React from 'react'

interface LoaderProps {
    /** Announced to assistive tech; the panel variant also shows it. */
    message?: string
    /** `profile` is a hero placeholder plus a section; `panel` is a single block. */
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
                <div className="loader-hero" aria-hidden="true">
                    <div className="loader-circle skeleton" />
                    <div className="loader-block skeleton" />
                </div>
                <div className="loader-section" aria-hidden="true">
                    <div className="loader-heading skeleton" />
                    <div className="loader-cards">
                        <div className="loader-card skeleton" />
                        <div className="loader-card skeleton" />
                        <div className="loader-card skeleton" />
                    </div>
                </div>
            </>
        ) : (
            <div className="loader-block skeleton">{message}</div>
        )}
    </div>
)

export default Loader
