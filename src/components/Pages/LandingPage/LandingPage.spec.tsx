import {
    cleanup,
    fireEvent,
    render,
    screen,
    within,
} from '@testing-library/react'
import React from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AlertBannerProvider from '../../../context/AlertBannerContext'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { useRecentArticleContext } from '../../../context/RecentArticleContext'
import profile from '../../../data/testData.json'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import { ProfileData } from '../../../types/profileDataTypes'
import LandingPage from './LandingPage'

const { setDarkMode } = vi.hoisted(() => ({ setDarkMode: vi.fn() }))

vi.mock('../../../context/ProfileDataContext')
vi.mock('../../../context/RecentArticleContext')
vi.mock('../../../context/ThemeContext', () => ({
    useTheme: () => ({ darkMode: true, setDarkMode }),
}))
vi.mock('../../../context/SectionInViewContext', () => ({
    useSectionInViewContext: () => ({
        currentSectionInView: 'summary',
        setCurrentSectionInView: vi.fn(),
    }),
}))
vi.mock('../../Molecules/DownloadCVButton/DownloadCVButton', () => ({
    default: () => <button type="button">Download CV</button>,
}))

beforeEach(() => {
    vi.mocked(useProfileDataContext).mockReturnValue({
        profileData: structuredClone(profile),
        leftPaneData: [],
        isLoadingProfile: false,
    })
    vi.mocked(useRecentArticleContext).mockReturnValue({
        recentArticles: [],
        isLoadingArticles: false,
    })
})

afterEach(() => {
    cleanup()
    vi.clearAllMocks()
})

const renderPortfolio = (data?: ProfileData) => {
    if (data) {
        vi.mocked(useProfileDataContext).mockReturnValue({
            profileData: data,
            leftPaneData: [],
            isLoadingProfile: false,
        })
    }
    return render(
        <MemoryRouter>
            <TranslationSeed>
                <AlertBannerProvider>
                    <LandingPage />
                </AlertBannerProvider>
            </TranslationSeed>
        </MemoryRouter>
    )
}

describe('dark gallery portfolio', () => {
    it('keeps real profile content and sorts projects without mutating the source', () => {
        const data = structuredClone(profile)
        data.projects.reverse()
        const originalOrder = data.projects.map(
            (project) => project.projectName
        )
        renderPortfolio(data)

        expect(
            screen.getByRole('heading', { level: 1, name: 'Anoop Jadhav.' })
        ).toBeInTheDocument()
        const projectSection = screen.getByRole('region', {
            name: 'Selected work.',
        })
        expect(
            within(projectSection)
                .getAllByRole('heading', { level: 3 })
                .map((heading) => heading.textContent)
        ).toEqual(['Courier Dost', 'Blender 3D Models'])
        expect(data.projects.map((project) => project.projectName)).toEqual(
            originalOrder
        )
        expect(
            screen.getByRole('link', { name: 'Explore Courier Dost' })
        ).toHaveAttribute('href', 'https://courierdost.com/')
        expect(screen.queryByText('{totalYearsOfExperience}')).toBeNull()
        expect(
            screen.getByText('Microsoft', { selector: 'strong' })
        ).toBeVisible()
    })

    it('respects feature toggles in both the content and navigation', () => {
        const data = structuredClone(profile)
        data.appFeatureAvailability = {
            ...data.appFeatureAvailability,
            projects: false,
            experience: false,
            skills: false,
            recentArticles: false,
            education: false,
            certifications: false,
            getInTouch: false,
            contactDetails: false,
        }
        renderPortfolio(data)

        expect(
            screen.queryByRole('region', { name: 'Selected work.' })
        ).toBeNull()
        expect(screen.queryByRole('link', { name: 'Work' })).toBeNull()
        expect(screen.queryByRole('link', { name: "Let's talk" })).toBeNull()
        expect(screen.queryByLabelText('Full Name')).toBeNull()
        expect(screen.queryByText('Currently at')).toBeNull()
        expect(
            screen.getByRole('button', { name: 'Download CV' })
        ).toBeVisible()
    })

    it('preserves contact links without duplicating the contact anchor when the form is disabled', () => {
        const data = structuredClone(profile)
        data.appFeatureAvailability.getInTouch = false
        const { container } = renderPortfolio(data)

        expect(container.querySelectorAll('#contactDetails')).toHaveLength(1)
        expect(screen.queryByLabelText('Full Name')).toBeNull()
        expect(
            screen.getByRole('link', { name: data.contactDetails.emailId })
        ).toHaveAttribute('href', `mailto:${data.contactDetails.emailId}`)
        expect(
            within(screen.getByRole('navigation')).getByRole('link', {
                name: "Let's talk",
            })
        ).toHaveAttribute('href', '/#contactDetails')
    })

    it('opens navigation with focus and returns focus to the toggle on Escape', () => {
        renderPortfolio()
        const toggle = screen.getByLabelText('Open navigation')
        // JSDOM does not apply the mobile media query that makes this focusable.
        toggle.style.display = 'inline-flex'
        fireEvent.click(toggle)

        expect(toggle).toHaveAttribute('aria-expanded', 'true')
        const navigation = screen.getByRole('navigation', {
            name: 'Main navigation',
        })
        expect(
            within(navigation).getByRole('link', { name: 'Work' })
        ).toHaveFocus()

        fireEvent.keyDown(navigation, { key: 'Escape' })

        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveFocus()
    })

    it('keeps the theme switch and gives empty articles a visible recovery path', () => {
        renderPortfolio()
        fireEvent.click(
            screen.getByRole('button', { name: 'Switch to light theme' })
        )

        expect(setDarkMode).toHaveBeenCalledWith(false)
        expect(
            screen.getByText(
                "Articles couldn't be displayed here. You can still read them on my blog."
            )
        ).toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: 'All articles' })
        ).toHaveAttribute('target', '_blank')
    })

    it('sanitizes profile HTML before displaying the summary and experience', () => {
        const data = structuredClone(profile)
        data.overview.summary =
            'My work.<script>alert("unsafe")</script><img src="x" onerror="alert(1)">'
        data.experience[0].summary =
            '<ul><li>My experience.</li></ul><script>alert("unsafe")</script>'
        const { container } = renderPortfolio(data)

        expect(container.querySelector('script')).toBeNull()
        expect(container.querySelector('img[onerror]')).toBeNull()
        expect(screen.getByText('My experience.')).toBeInTheDocument()
    })

    it('announces profile loading without showing uninitialized profile content', () => {
        vi.mocked(useProfileDataContext).mockReturnValue({
            profileData: structuredClone(profile),
            leftPaneData: [],
            isLoadingProfile: true,
        })
        renderPortfolio()

        expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true')
        expect(screen.queryByRole('heading', { level: 1 })).toBeNull()
        expect(screen.queryByRole('link', { name: 'Work' })).toBeNull()
    })
})
