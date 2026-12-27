import React from 'react'
import { useTranslation } from 'react-i18next'

const ProjectArtwork = ({
    name,
    variant,
}: {
    name: string
    variant: number
}) => {
    const { t } = useTranslation()
    return (
        <div className={`project-artwork artwork-${variant}`}>
            <span className="artwork-name" aria-hidden="true">
                {name}
            </span>
            <svg
                viewBox="0 0 560 360"
                fill="none"
                aria-hidden="true"
                focusable="false"
            >
                {variant === 0 ? (
                    <>
                        <path
                            d="M-20 230H90C130 230 130 110 170 110H320C360 110 360 290 410 290H580"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeDasharray="7 9"
                            opacity=".45"
                        />
                        <circle cx="90" cy="230" r="9" fill="currentColor" />
                        <circle cx="410" cy="290" r="9" fill="currentColor" />
                        <g className="artwork-object">
                            <path
                                d="m280 80 108 62v124l-108 62-108-62V142z"
                                fill="#efe8d5"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m172 142 108 62 108-62M280 204v124"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m224 112 108 63v47l-23 13v-47l-108-63"
                                fill="#a75336"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m192 235 47 27m-47-15 29 17"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                        </g>
                    </>
                ) : (
                    <>
                        <ellipse
                            cx="280"
                            cy="290"
                            rx="160"
                            ry="35"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                        <ellipse
                            cx="280"
                            cy="290"
                            rx="112"
                            ry="23"
                            stroke="currentColor"
                            opacity=".4"
                        />
                        <g className="artwork-object">
                            <path
                                d="m280 70 114 64v126l-114 64-114-64V134z"
                                fill="#ddd8ed"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m166 134 114 65 114-65-114-64z"
                                fill="#f4f0fa"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m280 199 114-65v126l-114 64z"
                                fill="#807792"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <circle
                                cx="230"
                                cy="225"
                                r="25"
                                stroke="currentColor"
                                strokeWidth="2"
                            />
                            <path
                                d="m208 212 44 26m-37-38 29 51"
                                stroke="currentColor"
                            />
                        </g>
                        <path
                            d="M440 85v26m-13-13h26M115 80v18m-9-9h18"
                            stroke="currentColor"
                            strokeWidth="2"
                        />
                    </>
                )}
            </svg>
            <span className="artwork-caption">
                {t('portfolio.projectIllustration')}
            </span>
        </div>
    )
}

export default ProjectArtwork
