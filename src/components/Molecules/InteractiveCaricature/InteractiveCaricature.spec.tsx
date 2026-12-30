import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import InteractiveCaricature from './InteractiveCaricature'

const media = Object.assign(new EventTarget(), {
    matches: false,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
})
const disconnect = vi.fn()
let reportIntersection: (
    entries: Pick<IntersectionObserverEntry, 'isIntersecting'>[]
) => void

const renderCaricature = () => {
    const result = render(
        <TranslationSeed>
            <InteractiveCaricature name="Anoop" />
        </TranslationSeed>
    )
    const button = screen.getByRole('button', { name: 'Say hello to Anoop' })
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue({
        x: 100,
        y: 100,
        left: 100,
        top: 100,
        right: 300,
        bottom: 300,
        width: 200,
        height: 200,
        toJSON: () => ({}),
    })
    return { ...result, button }
}

beforeEach(() => {
    vi.useFakeTimers()
    media.matches = false
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    vi.stubGlobal(
        'matchMedia',
        vi.fn(() => media)
    )
    vi.stubGlobal(
        'PointerEvent',
        class extends MouseEvent {
            pointerType: string

            constructor(type: string, init: PointerEventInit = {}) {
                super(type, init)
                this.pointerType = init.pointerType ?? 'mouse'
            }
        }
    )
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: typeof reportIntersection) {
                reportIntersection = callback
            }

            observe = vi.fn()
            disconnect = disconnect
        }
    )
})

afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
})

describe('interactive caricature', () => {
    it('stays neutral while tracking a pointer and bounds the independent eye gaze', () => {
        const { button } = renderCaricature()

        expect(button).toHaveAttribute('data-expression', 'neutral')
        fireEvent.pointerMove(window, { clientX: 250, clientY: 250 })
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0.250')

        fireEvent.pointerMove(window, { clientX: 1000, clientY: -1000 })
        expect(button.style.getPropertyValue('--caricature-x')).toBe('1.000')
        expect(button.style.getPropertyValue('--caricature-y')).toBe('-1.000')
        expect(button).toHaveAttribute('data-expression', 'neutral')

        fireEvent.pointerOut(window, { relatedTarget: null })
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')
        expect(button.style.getPropertyValue('--caricature-y')).toBe('0')

        fireEvent.pointerMove(window, { clientX: 100, clientY: 300 })
        fireEvent.pointerCancel(window)
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')
        expect(button.style.getPropertyValue('--caricature-y')).toBe('0')
    })

    it('smiles on hover and keeps the smile while keyboard-focused', () => {
        const { button } = renderCaricature()
        fireEvent.pointerEnter(button, { pointerType: 'mouse' })
        expect(button).toHaveAttribute('data-expression', 'happy')

        fireEvent.focus(button)
        fireEvent.pointerLeave(button)
        expect(button).toHaveAttribute('data-expression', 'happy')
        fireEvent.blur(button)
        expect(button).toHaveAttribute('data-expression', 'neutral')
    })

    it('ignores touch movement but blinks once on tap without a text badge or queued blinks', () => {
        const { button } = renderCaricature()
        expect(button).toHaveTextContent(/^$/)

        fireEvent.pointerMove(button, {
            clientX: 300,
            clientY: 100,
            pointerType: 'touch',
        })
        expect(button.style.getPropertyValue('--caricature-x')).not.toBe(
            '1.000'
        )

        fireEvent.click(button)
        expect(button).toHaveAttribute('data-blinking', 'true')
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(button).toHaveTextContent(/^$/)

        act(() => vi.advanceTimersByTime(150))
        fireEvent.click(button)
        act(() => vi.advanceTimersByTime(149))
        expect(button).toHaveAttribute('data-blinking', 'true')
        act(() => vi.advanceTimersByTime(1))
        expect(button).toHaveAttribute('data-blinking', 'false')

        fireEvent.click(button)
        expect(button).toHaveAttribute('data-blinking', 'true')
    })

    it('looks toward a focused action and returns to neutral after it leaves', () => {
        const { button, rerender } = renderCaricature()
        const target = document.createElement('button')
        vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({
            x: 400,
            y: 400,
            left: 400,
            top: 400,
            right: 500,
            bottom: 450,
            width: 100,
            height: 50,
            toJSON: () => ({}),
        })
        rerender(
            <TranslationSeed>
                <InteractiveCaricature name="Anoop" attentionTarget={target} />
            </TranslationSeed>
        )
        expect(button).toHaveAttribute('data-expression', 'happy')
        expect(button.style.getPropertyValue('--caricature-x')).toBe('1.000')
        expect(button.style.getPropertyValue('--caricature-y')).toBe('1.000')

        rerender(
            <TranslationSeed>
                <InteractiveCaricature name="Anoop" />
            </TranslationSeed>
        )
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')
    })

    it('does not track the pointer or blink on click in reduced-motion mode', () => {
        media.matches = true
        const { button } = renderCaricature()

        fireEvent.pointerMove(button, { clientX: 300, clientY: 100 })
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')
        fireEvent.click(button)
        expect(button).toHaveAttribute('data-awake', 'false')
        expect(button).toHaveAttribute('data-blinking', 'false')
    })

    it('resets an active interaction when reduced motion is enabled', () => {
        const { button } = renderCaricature()
        fireEvent.pointerMove(button, { clientX: 300, clientY: 100 })

        act(() => {
            media.matches = true
            media.dispatchEvent(new Event('change'))
        })
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')

        act(() => {
            media.matches = false
            media.dispatchEvent(new Event('change'))
        })
        fireEvent.click(button)
        act(() => {
            media.matches = true
            media.dispatchEvent(new Event('change'))
        })
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(vi.getTimerCount()).toBe(0)
    })

    it('cancels the greeting offscreen and when the page is hidden', () => {
        const { button } = renderCaricature()
        fireEvent.click(button)

        act(() => reportIntersection([{ isIntersecting: false }]))
        expect(button).toHaveAttribute('data-awake', 'false')
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(vi.getTimerCount()).toBe(0)

        fireEvent.pointerMove(window, { clientX: 1000, clientY: 1000 })
        expect(button.style.getPropertyValue('--caricature-x')).toBe('0')
        act(() => reportIntersection([{ isIntersecting: true }]))
        fireEvent.click(button)
        vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
        fireEvent(document, new Event('visibilitychange'))
        expect(button).toHaveAttribute('data-expression', 'neutral')
        expect(button).toHaveAttribute('data-awake', 'false')
        expect(vi.getTimerCount()).toBe(0)
    })

    it('cleans up an in-progress greeting on unmount', () => {
        const { button, unmount } = renderCaricature()
        fireEvent.click(button)
        unmount()

        expect(vi.getTimerCount()).toBe(0)
        expect(disconnect).toHaveBeenCalledOnce()
    })
})
