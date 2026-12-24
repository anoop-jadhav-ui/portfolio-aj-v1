import { act, render, screen } from '@testing-library/react'
import React, { StrictMode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import LandingPage from '../components/Pages/LandingPage/LandingPage'
import { initialProfileData } from '../helpers/defaultValues'
import fetchProfileData from '../helpers/fetchProfileData'
import TranslationSeed from '../testUtils/TranslationSeed'
import { ProfileData } from '../types/profileDataTypes'
import {
    ProfileDataContextProvider,
    useProfileDataContext,
} from './ProfileDataContext'

vi.mock('../helpers/fetchProfileData')
vi.mock('./ThemeContext', () => ({
    useTheme: () => ({ isMobile: false }),
}))
vi.mock('../components/Molecules/Header/Header', () => ({
    default: () => <header>Portfolio header</header>,
}))
vi.mock('../components/Molecules/LeftPane/LeftPane', () => ({
    default: () => <nav>Profile sections</nav>,
}))
vi.mock('../components/Organisms/Summary/Summary', () => ({
    default: () => {
        const { profileData } = useProfileDataContext()
        return <h1>{profileData.overview.summary}</h1>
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

const Page = () => (
    <TranslationSeed>
        <ProfileDataContextProvider>
            <LandingPage />
        </ProfileDataContextProvider>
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
            await screen.findByRole('heading', {
                name: profile.overview.summary,
            })
        ).toBeInTheDocument()
        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(screen.getByRole('navigation')).toHaveTextContent(
            'Profile sections'
        )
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
