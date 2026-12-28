import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import profile from '../../../data/testData.json'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import LeftPane from './LeftPane'
import { sectionDetails } from './leftPaneData'

vi.mock('../../../context/ProfileDataContext')
vi.mock('../../../context/SectionInViewContext', () => ({
    useSectionInViewContext: () => ({ currentSectionInView: 'summary' }),
}))

const setMedia = (mobile = false, reducedMotion = false) => {
    vi.stubGlobal(
        'matchMedia',
        vi.fn((query: string) => ({
            matches: query === '(max-width: 768px)' ? mobile : reducedMotion,
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        }))
    )
}

beforeEach(() => {
    sessionStorage.clear()
    setMedia()
    vi.mocked(useProfileDataContext).mockReturnValue({
        profileData: profile,
        leftPaneData: [
            { ...sectionDetails.summary, label: 'Summary' },
            { ...sectionDetails.projects, label: 'Fun Learning Projects' },
        ],
        isLoadingProfile: false,
    })
})

afterEach(() => {
    cleanup()
    sessionStorage.clear()
    vi.clearAllMocks()
    vi.unstubAllGlobals()
})

const renderNavigation = () => {
    render(
        <TranslationSeed>
            <LeftPane />
            <section className="projects" aria-label="Project section" />
        </TranslationSeed>
    )
    const scroll = vi.fn()
    Object.defineProperty(
        screen.getByRole('region', { name: 'Project section' }),
        'scrollIntoView',
        { value: scroll }
    )
    const toggle = screen.getByRole('button', {
        name: 'Section navigation',
    })
    fireEvent.click(toggle)
    return { toggle, scroll }
}

describe('section navigation', () => {
    it('returns keyboard focus to the toggle when Escape closes the menu', () => {
        const { toggle } = renderNavigation()
        const selected = screen.getByRole('button', {
            name: 'Summary',
        })
        expect(selected).toHaveAttribute('aria-current', 'true')
        selected.focus()

        fireEvent.keyDown(selected, { key: 'Escape' })

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveFocus()
        expect(
            screen.queryByRole('button', {
                name: 'Summary',
            })
        ).not.toBeInTheDocument()
    })

    it('keeps desktop navigation open after selecting a section', () => {
        const { toggle, scroll } = renderNavigation()

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Fun Learning Projects',
            })
        )

        expect(scroll).toHaveBeenCalledWith({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest',
        })
        expect(toggle).toHaveAttribute('aria-expanded', 'true')
    })

    it('closes mobile navigation and respects reduced motion when selecting a section', () => {
        setMedia(true, true)
        const { toggle, scroll } = renderNavigation()

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Fun Learning Projects',
            })
        )

        expect(scroll).toHaveBeenCalledWith({
            behavior: 'instant',
            block: 'start',
            inline: 'nearest',
        })
        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveFocus()
    })
})
