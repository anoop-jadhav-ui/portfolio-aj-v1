import React, { useId } from 'react'
import characterBase from '/images/caricature-base.webp'
import faceAtlas from '/images/caricature-faces.webp'

const expressions = ['neutral', 'happy', 'wink'] as const

const CaricatureArtwork = () => {
    const id = useId()

    return (
        <span className="caricature-artwork" aria-hidden="true">
            <img
                className="caricature-base"
                src={characterBase}
                alt=""
                width="524"
                height="521"
                loading="eager"
                draggable={false}
            />
            <svg
                className="caricature-features"
                viewBox="64 0 524 521"
                fill="none"
                focusable="false"
            >
                <defs>
                    <clipPath id={`${id}-left-eye`}>
                        <rect x="245" y="198" width="56" height="38" />
                    </clipPath>
                    <clipPath id={`${id}-right-eye`}>
                        <rect x="348" y="196" width="54" height="39" />
                    </clipPath>
                </defs>
                {(['left', 'right'] as const).map((side, index) => (
                    <g
                        key={side}
                        className={`caricature-eye caricature-eye-${side}`}
                        clipPath={`url(#${id}-${side}-eye)`}
                    >
                        <g className="caricature-pupil">
                            <svg
                                x={index === 0 ? 261 : 359}
                                y={index === 0 ? 200 : 199}
                                width="24"
                                height="24"
                                viewBox={`${index * 32} 600 24 24`}
                                overflow="hidden"
                            >
                                <image
                                    href={faceAtlas}
                                    width="800"
                                    height="800"
                                />
                            </svg>
                        </g>
                    </g>
                ))}
                <svg
                    x="224"
                    y="142"
                    width="200"
                    height="200"
                    viewBox="0 0 200 200"
                    overflow="hidden"
                >
                    {expressions.map((expression) => (
                        <g
                            key={expression}
                            className={`caricature-face-pose caricature-face-${expression}`}
                        >
                            <image
                                className="caricature-face-frame"
                                href={faceAtlas}
                                width="800"
                                height="800"
                            />
                        </g>
                    ))}
                </svg>
            </svg>
        </span>
    )
}

export default CaricatureArtwork
