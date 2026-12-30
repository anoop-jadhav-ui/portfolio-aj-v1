import './InteractiveCaricature.css'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion'
import CaricatureArtwork from './CaricatureArtwork'

const InteractiveCaricature = ({
    name,
    attentionTarget = null,
}: {
    name: string
    attentionTarget?: HTMLElement | null
}) => {
    const { t } = useTranslation()
    const prefersReducedMotion = usePrefersReducedMotion()
    const buttonRef = useRef<HTMLButtonElement>(null)
    const blinkTimer = useRef<number | null>(null)
    const [isBlinking, setIsBlinking] = useState(false)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [isInView, setIsInView] = useState(true)
    const [isPageVisible, setIsPageVisible] = useState(() => !document.hidden)
    const isAwake = isInView && isPageVisible

    const resetLook = useCallback(() => {
        buttonRef.current?.style.setProperty('--caricature-x', '0')
        buttonRef.current?.style.setProperty('--caricature-y', '0')
    }, [])

    const resetInteraction = useCallback(() => {
        resetLook()
        if (blinkTimer.current !== null) {
            window.clearTimeout(blinkTimer.current)
            blinkTimer.current = null
        }
        setIsBlinking(false)
        setIsHovered(false)
    }, [resetLook])

    useEffect(() => {
        if (prefersReducedMotion) resetInteraction()
    }, [prefersReducedMotion, resetInteraction])

    useEffect(() => {
        const handleVisibility = () => {
            setIsPageVisible(!document.hidden)
            if (document.hidden) resetInteraction()
        }
        const observer =
            typeof IntersectionObserver === 'undefined'
                ? null
                : new IntersectionObserver(([entry]) => {
                      setIsInView(entry.isIntersecting)
                      if (!entry.isIntersecting) resetInteraction()
                  })

        if (buttonRef.current) observer?.observe(buttonRef.current)
        document.addEventListener('visibilitychange', handleVisibility)
        window.addEventListener('blur', resetInteraction)

        return () => {
            observer?.disconnect()
            document.removeEventListener('visibilitychange', handleVisibility)
            window.removeEventListener('blur', resetInteraction)
            if (blinkTimer.current !== null) {
                window.clearTimeout(blinkTimer.current)
            }
        }
    }, [resetInteraction])

    const lookAt = useCallback((clientX: number, clientY: number) => {
        const button = buttonRef.current
        if (!button) return
        const { left, top, width, height } = button.getBoundingClientRect()
        if (!width || !height) return

        const x = Math.max(
            -1,
            Math.min(1, (clientX - left - width / 2) / width)
        )
        const y = Math.max(
            -1,
            Math.min(1, (clientY - top - height * 0.41) / height)
        )

        button.style.setProperty('--caricature-x', x.toFixed(3))
        button.style.setProperty('--caricature-y', y.toFixed(3))
    }, [])

    useEffect(() => {
        if (!isAwake || prefersReducedMotion) return

        const followPointer = (event: PointerEvent) => {
            if (event.pointerType !== 'touch' && !document.hidden) {
                lookAt(event.clientX, event.clientY)
            }
        }
        const leaveWindow = (event: PointerEvent) => {
            if (!event.relatedTarget) resetLook()
        }

        window.addEventListener('pointermove', followPointer, { passive: true })
        window.addEventListener('pointerout', leaveWindow)
        window.addEventListener('pointercancel', resetLook)
        return () => {
            window.removeEventListener('pointermove', followPointer)
            window.removeEventListener('pointerout', leaveWindow)
            window.removeEventListener('pointercancel', resetLook)
        }
    }, [isAwake, prefersReducedMotion, lookAt, resetLook])

    useEffect(() => {
        if (isAwake && attentionTarget && !prefersReducedMotion) {
            const target = attentionTarget.getBoundingClientRect()
            lookAt(
                target.left + target.width / 2,
                target.top + target.height / 2
            )
        } else {
            resetLook()
        }
    }, [
        attentionTarget,
        isAwake,
        prefersReducedMotion,
        lookAt,
        resetLook,
    ])

    const blink = () => {
        if (
            blinkTimer.current !== null ||
            !isAwake ||
            prefersReducedMotion ||
            document.hidden
        )
            return

        setIsBlinking(true)
        // Matches the caricature-click-blink duration.
        blinkTimer.current = window.setTimeout(() => {
            setIsBlinking(false)
            blinkTimer.current = null
        }, 300)
    }

    const expression = !isAwake
        ? 'neutral'
        : attentionTarget || isHovered || isFocused
          ? 'happy'
          : 'neutral'

    return (
        <button
            ref={buttonRef}
            type="button"
            className="interactive-caricature"
            data-expression={expression}
            data-awake={isAwake && !prefersReducedMotion}
            data-blinking={isBlinking}
            aria-label={t('caricature.sayHelloTo', { name })}
            onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setIsHovered(true)
            }}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onClick={blink}
        >
            <CaricatureArtwork />
        </button>
    )
}

export default InteractiveCaricature
