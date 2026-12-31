import './Loader.css'
import React, { useId, useMemo } from 'react'
import logo from '../../../assets/aj-logo-animated-strip.svg?raw'
import LoadingWordmark from './LoadingWordmark'

const Loader = ({
    message = '',
    variant = 'profile',
}: {
    message?: string
    variant?: 'profile' | 'panel'
}) => {
    // Several loaders can be on screen at once, so each one needs its own mask ids.
    const id = useId().replace(/:/g, '')
    const markup = useMemo(
        () => ({ __html: logo.replaceAll('aj-mk-', `aj-mk-${id}-`) }),
        [id]
    )

    return (
        <div
            className={`loader loader-${variant}`}
            role="status"
            aria-busy="true"
            aria-live="polite"
        >
            <div className="svg-wrapper">
                {/* Inlined, not loaded as a file, so the stripes follow the site theme. */}
                <div
                    className="loader-logo"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={markup}
                />
                <LoadingWordmark />
                {/* The page loader keeps its message for screen readers only. */}
                <div
                    className={
                        variant === 'panel'
                            ? 'loading-text text-center'
                            : 'loader-sr-only'
                    }
                >
                    <div className="secondary">{message}</div>
                </div>
            </div>
        </div>
    )
}
export default Loader
