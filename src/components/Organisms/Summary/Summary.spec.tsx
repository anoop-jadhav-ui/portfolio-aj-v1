import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import profile from '../../../data/testData.json'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import Summary from './Summary'

vi.mock('../../../context/ProfileDataContext')
vi.mock('../../../hooks/usePrefersReducedMotion', () => ({
    default: () => false,
}))
vi.mock('../../../context/ThemeContext', () => ({
    useTheme: () => ({ darkMode: true }),
}))
vi.mock('../../Molecules/SectionWrapper/SectionWrapper', () => ({
    default: (Component: React.ComponentType) => Component,
}))
vi.mock('../../Molecules/DownloadCVButton/DownloadCVButton', () => ({
    default: () => (
        <div>
            <button>Download CV</button>
        </div>
    ),
}))
vi.mock('../../Molecules/ContactMeButton/ContactMeButton', () => ({
    default: () => (
        <div>
            <button>Contact Me</button>
        </div>
    ),
}))

const expertise =
    'frontend engineering, full-stack development, and UI/UX design'

const renderSummary = (summary = profile.overview.summary) => {
    vi.mocked(useProfileDataContext).mockReturnValue({
        profileData: {
            ...profile,
            overview: { ...profile.overview, summary },
        },
        leftPaneData: [],
        isLoadingProfile: false,
    })
    return render(
        <TranslationSeed>
            <Summary />
        </TranslationSeed>
    )
}

beforeEach(() => {
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
})

afterEach(() => {
    vi.restoreAllMocks()
    vi.clearAllMocks()
})

it('connects CTA focus and hover to the character without losing keyboard attention', () => {
    const { container } = renderSummary()
    const character = screen.getByRole('button', { name: /say hello to/i })
    const contact = screen.getByRole('button', { name: 'Contact Me' })
    const download = screen.getByRole('button', { name: 'Download CV' })

    fireEvent.focus(contact)
    expect(character).toHaveAttribute('data-expression', 'happy')
    fireEvent.pointerOver(download)
    fireEvent.pointerLeave(container.querySelector('.summary-buttons')!)
    expect(character).toHaveAttribute('data-expression', 'happy')
    fireEvent.blur(contact, { relatedTarget: null })
    expect(character).toHaveAttribute('data-expression', 'neutral')
})

describe('profile summary emphasis', () => {
    it('preserves the role and experience highlights without adding expertise emphasis', () => {
        const { container } = renderSummary()

        expect(screen.getByText('UX Engineer').tagName).toBe('SPAN')
        expect(screen.getByText(/^\d+ years$/).tagName).toBe('SPAN')
        expect(container.querySelector('.summary-text')).toHaveTextContent(
            expertise
        )
        expect(container.querySelectorAll('.summary-text span')).toHaveLength(2)
        expect(
            screen.queryByText('{totalYearsOfExperience}')
        ).not.toBeInTheDocument()
    })

    it('preserves emphasis explicitly included in the profile', () => {
        const { container } = renderSummary(
            `Experience in <span><strong>${expertise}</strong></span>.`
        )

        expect(container.querySelector('.summary-text span span')).toBeNull()
        expect(screen.getByText(expertise).closest('span')).not.toBeNull()
    })

    it('keeps sanitizing profile HTML', () => {
        const { container } = renderSummary(
            `Experience in ${expertise}. <script>alert('unsafe')</script><img src="x" onerror="alert('unsafe')" />`
        )

        expect(container.querySelector('script')).toBeNull()
        expect(
            container.querySelector('.summary-text img')
        ).not.toHaveAttribute('onerror')
        expect(container.querySelector('.summary-text')).toHaveTextContent(
            expertise
        )
    })
})
