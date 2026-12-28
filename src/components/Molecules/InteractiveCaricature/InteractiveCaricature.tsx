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
    const greetingTimer = useRef<number | null>(null)
    const [isGreeting, setIsGreeting] = useState(false)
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
        if (greetingTimer.current !== null) {
            window.clearTimeout(greetingTimer.current)
            greetingTimer.current = null
        }
        setIsGreeting(false)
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
            if (greetingTimer.current !== null) {
                window.clearTimeout(greetingTimer.current)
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
            if (
                event.pointerType !== 'touch' &&
                greetingTimer.current === null &&
                !document.hidden
            ) {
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
        if (isGreeting) return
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
        isGreeting,
        prefersReducedMotion,
        lookAt,
        resetLook,
    ])

    const sayHello = () => {
        if (greetingTimer.current !== null || !isAwake || document.hidden)
            return

        resetLook()
        setIsGreeting(true)
        greetingTimer.current = window.setTimeout(() => {
            setIsGreeting(false)
            greetingTimer.current = null
        }, 1200)
    }

    const expression = !isAwake
        ? 'neutral'
        : isGreeting
          ? 'wink'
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
            aria-label={t('caricature.sayHelloTo', { name })}
            onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setIsHovered(true)
            }}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onClick={sayHello}
        >
            <CaricatureArtwork />
        </button>
    )
}

export default InteractiveCaricature
