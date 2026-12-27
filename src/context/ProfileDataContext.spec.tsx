import { act, render, screen } from '@testing-library/react'
import React, { StrictMode } from 'react'
import { MemoryRouter } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LandingPage from '../components/Pages/LandingPage/LandingPage'
import { initialProfileData } from '../helpers/defaultValues'
import fetchProfileData from '../helpers/fetchProfileData'
import TranslationSeed from '../testUtils/TranslationSeed'
import { ProfileData } from '../types/profileDataTypes'
import { ProfileDataContextProvider } from './ProfileDataContext'

vi.mock('../helpers/fetchProfileData')
vi.mock('./ThemeContext', () => ({
    useTheme: () => ({ isMobile: false }),
}))
vi.mock('../components/Molecules/Header/Header', () => ({
    default: () => <header>Portfolio header</header>,
}))
vi.mock('../components/Molecules/DownloadCVButton/DownloadCVButton', () => ({
    default: () => null,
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

const Page = () => (
    <TranslationSeed>
        <MemoryRouter>
            <ProfileDataContextProvider>
                <LandingPage />
            </ProfileDataContextProvider>
        </MemoryRouter>
    </TranslationSeed>
)

afterEach(() => {
    vi.clearAllMocks()
})

describe('profile loading', () => {
    it('keeps stale profile content and navigation hidden until the request settles', async () => {
        const request = Promise.withResolvers<ProfileData>()
        vi.mocked(fetchProfileData).mockReturnValueOnce(request.promise)
        render(<Page />)

        expect(screen.getByText('Portfolio header')).toBeInTheDocument()
        expect(screen.getByRole('status')).toHaveTextContent(
            'Loading profile...'
        )
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()

        await act(async () => request.resolve(profile))

        expect(
            await screen.findByText(profile.overview.summary)
        ).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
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
            await screen.findByText(profile.overview.summary)
        ).toBeInTheDocument()

        await act(async () =>
            staleRequest.resolve({
                ...profile,
                overview: { ...profile.overview, summary: 'Stale content' },
            })
        )
        expect(screen.getByText(profile.overview.summary)).toBeInTheDocument()
        expect(screen.queryByText('Stale content')).not.toBeInTheDocument()
    })
})
