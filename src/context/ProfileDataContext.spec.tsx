import { act, fireEvent, render, screen } from '@testing-library/react'
import React, { StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LandingPage from '../components/Pages/LandingPage/LandingPage'
import { initialProfileData } from '../helpers/defaultValues'
import fetchProfileData from '../helpers/fetchProfileData'
import { getRecentArticles } from '../helpers/hashnodeApi'
import holdLoader from '../helpers/holdLoader'
import TranslationSeed from '../testUtils/TranslationSeed'
import { ProfileData } from '../types/profileDataTypes'
import {
    ProfileDataContextProvider,
    useProfileDataContext,
} from './ProfileDataContext'
import { RecentArticleContextProvider } from './RecentArticleContext'

vi.mock('../helpers/fetchProfileData')
vi.mock('../helpers/hashnodeApi')
vi.mock('../helpers/holdLoader', () => ({
    default: vi.fn(() => Promise.resolve()),
}))
vi.mock('../components/Molecules/Header/Header', () => ({
    default: () => <header>Portfolio header</header>,
}))
vi.mock('../components/Molecules/SectionWrapper/SectionWrapper', () => ({
    default: (Component: React.ComponentType) => Component,
}))
const projectsChunk = vi.hoisted(() => Promise.withResolvers<void>())
const artwork = vi.hoisted(() => Promise.withResolvers<void>())
vi.mock(
    '../components/Molecules/InteractiveCaricature/caricatureAssets',
    () => ({
        preloadCaricatureArtwork: () => artwork.promise,
    })
)
vi.mock('../components/Organisms/Projects/Projects', async () => {
    await projectsChunk.promise
    return { default: () => <h2>Projects ready</h2> }
})
vi.mock('../components/Organisms/Summary/Summary', () => ({
    default: () => {
        const { profileData } = useProfileDataContext()
        return (
            <section className="summary">
                <h1>{profileData.overview.summary}</h1>
            </section>
        )
    },
}))

const profile: ProfileData = {
    ...initialProfileData,
    appFeatureAvailability: {
        ...initialProfileData.appFeatureAvailability,
        summary: true,
    },
    overview: {
        name: 'Profile name',
        title: 'Engineer',
        summary: 'The current Firebase summary',
    },
}

const Page = ({ home = true }: { home?: boolean }) => (
    <TranslationSeed>
        <ProfileDataContextProvider>
            {home && <LandingPage />}
        </ProfileDataContextProvider>
    </TranslationSeed>
)

afterEach(() => {
    vi.clearAllMocks()
    vi.unstubAllGlobals()
    sessionStorage.clear()
})

describe('profile loading', () => {
    it('keeps content and navigation hidden until profile data and artwork are ready', async () => {
        const request = Promise.withResolvers<ProfileData>()
        vi.mocked(fetchProfileData).mockReturnValueOnce(request.promise)
        render(<Page />)

        expect(screen.queryByText('Portfolio header')).not.toBeInTheDocument()
        expect(screen.getByRole('status')).toHaveTextContent(
            'Loading profile...'
        )
        expect(
            screen.getByText('Loading profile...').parentElement
        ).toHaveClass('loader-sr-only')
        expect(screen.getByRole('status')).toHaveClass('loader-profile')
        expect(
            screen.getByRole('status').querySelector('.loader-logo svg')
        ).toBeInTheDocument()
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()

        await act(async () => request.resolve(profile))

        expect(screen.getByRole('status')).toHaveClass('loader-profile')
        expect(screen.queryByText('Portfolio header')).not.toBeInTheDocument()
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()

        await act(async () => artwork.resolve())

        expect(
            await screen.findByRole('heading', {
                name: profile.overview.summary,
            })
        ).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(screen.getByText('Portfolio header')).toBeInTheDocument()
        expect(screen.getByRole('navigation')).toBeInTheDocument()
    })

    it('keeps the loader up for its minimum time after content is ready', async () => {
        const minimumTime = Promise.withResolvers<void>()
        vi.mocked(holdLoader).mockReturnValue(minimumTime.promise)
        vi.mocked(fetchProfileData).mockResolvedValueOnce(profile)
        render(<Page />)
        const loader = screen.getByRole('status')
        await act(async () => {})

        expect(screen.getByRole('status')).toBe(loader)
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()

        await act(async () => minimumTime.resolve())

        expect(await screen.findByRole('heading')).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        vi.mocked(holdLoader).mockImplementation(() => Promise.resolve())
    })

    it('does not hold the loader again when returning to Home', async () => {
        vi.mocked(fetchProfileData).mockResolvedValueOnce(profile)
        const { rerender } = render(<Page />)
        await screen.findByRole('heading')

        rerender(<Page home={false} />)
        rerender(<Page />)

        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(screen.getByRole('heading')).toBeInTheDocument()
        expect(holdLoader).toHaveBeenCalledOnce()
    })

    it('preserves the same loader while an enabled section chunk is pending', async () => {
        const request = Promise.withResolvers<ProfileData>()
        vi.mocked(fetchProfileData).mockReturnValueOnce(request.promise)
        render(<Page />)
        const loader = screen.getByRole('status')

        await act(async () =>
            request.resolve({
                ...profile,
                appFeatureAvailability: {
                    ...profile.appFeatureAvailability,
                    projects: true,
                },
            })
        )

        expect(screen.getByRole('status')).toBe(loader)
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()

        await act(async () => projectsChunk.resolve())
        expect(await screen.findByText('Projects ready')).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
    })

    it('waits for article content when the section is enabled', async () => {
        const articles = Promise.withResolvers<[]>()
        vi.mocked(getRecentArticles).mockReturnValueOnce(articles.promise)
        vi.mocked(fetchProfileData).mockResolvedValueOnce({
            ...profile,
            appFeatureAvailability: {
                ...profile.appFeatureAvailability,
                recentArticles: true,
            },
        })
        render(
            <RecentArticleContextProvider>
                <Page />
            </RecentArticleContextProvider>
        )
        const loader = screen.getByRole('status')
        await act(async () => {})

        expect(screen.getByRole('status')).toBe(loader)
        expect(screen.queryByText('Portfolio header')).not.toBeInTheDocument()
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()

        await act(async () => articles.resolve([]))
        expect(
            await screen.findByRole('heading', {
                name: profile.overview.summary,
            })
        ).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
    })

    it('does not leave the page loading after an article request fails', async () => {
        const error = new Error('Article request failed')
        const consoleError = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {})
        vi.mocked(getRecentArticles).mockRejectedValueOnce(error)
        vi.mocked(fetchProfileData).mockResolvedValueOnce({
            ...profile,
            appFeatureAvailability: {
                ...profile.appFeatureAvailability,
                recentArticles: true,
            },
        })
        try {
            render(
                <RecentArticleContextProvider>
                    <Page />
                </RecentArticleContextProvider>
            )
            expect(
                await screen.findByRole('heading', {
                    name: profile.overview.summary,
                })
            ).toBeInTheDocument()
            expect(screen.queryByRole('status')).not.toBeInTheDocument()
            expect(consoleError).toHaveBeenCalledWith(
                'Failed to load recent articles:',
                error
            )
        } finally {
            consoleError.mockRestore()
        }
    })

    it('closes mobile navigation after section selection or Escape', async () => {
        vi.stubGlobal(
            'matchMedia',
            vi.fn((query: string) => ({
                matches: query === '(max-width: 768px)',
            }))
        )
        vi.mocked(fetchProfileData).mockResolvedValueOnce(profile)
        render(<Page />)
        await screen.findByRole('heading')
        const section = document.querySelector('.summary')!
        const scrollIntoView = vi.fn()
        section.scrollIntoView = scrollIntoView
        const toggle = screen.getByRole('button', {
            name: 'Section navigation',
        })

        fireEvent.click(toggle)
        expect(toggle).toHaveAttribute('aria-expanded', 'true')
        const sectionButton = document.querySelector<HTMLButtonElement>(
            '#section-nav-menu button'
        )!
        fireEvent.click(sectionButton)
        expect(scrollIntoView).toHaveBeenCalledOnce()
        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveFocus()

        fireEvent.click(toggle)
        fireEvent.keyDown(sectionButton, { key: 'Escape' })
        expect(toggle).toHaveAttribute('aria-expanded', 'false')
        expect(toggle).toHaveFocus()
    })

    it('ignores a stale request from a cleaned-up effect in Strict Mode', async () => {
        const staleRequest = Promise.withResolvers<ProfileData>()
        const currentRequest = Promise.withResolvers<ProfileData>()
        vi.mocked(fetchProfileData)
            .mockReturnValueOnce(staleRequest.promise)
            .mockReturnValueOnce(currentRequest.promise)
        render(
            <StrictMode>
                <Page />
            </StrictMode>
        )

        await act(async () => currentRequest.resolve(profile))
        expect(
            await screen.findByRole('heading', {
                name: profile.overview.summary,
            })
        ).toBeInTheDocument()

        await act(async () =>
            staleRequest.resolve({
                ...profile,
                overview: { ...profile.overview, summary: 'Stale content' },
            })
        )
        expect(screen.getByRole('heading')).toHaveTextContent(
            profile.overview.summary
        )
        expect(screen.queryByText('Stale content')).not.toBeInTheDocument()
    })
})
