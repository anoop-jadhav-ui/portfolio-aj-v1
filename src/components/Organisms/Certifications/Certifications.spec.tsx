import { render, screen, within } from '@testing-library/react'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { initialProfileData } from '../../../helpers/defaultValues'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import Certifications from './Certifications'

vi.mock('../../../context/ProfileDataContext')
vi.mock('../../Molecules/SectionWrapper/SectionWrapper', () => ({
    default: (Component: React.ComponentType) => Component,
}))

const certificates = [
    {
        name: 'Cloud Fundamentals',
        summary: 'Cloud Academy',
        urlToCertificate: 'https://example.com/cloud',
    },
    {
        name: 'Frontend Development with Accessible Interfaces',
        summary: 'Web Academy',
        urlToCertificate: 'https://example.com/frontend',
    },
]

beforeEach(() => {
    vi.mocked(useProfileDataContext).mockReturnValue({
        profileData: { ...initialProfileData, certifications: certificates },
        leftPaneData: [],
        isLoadingProfile: false,
    })
})

const renderCertificates = () =>
    render(
        <TranslationSeed>
            <Certifications />
        </TranslationSeed>
    )

describe('certifications', () => {
    it('presents the credentials as a list with their original titles and issuers', () => {
        renderCertificates()

        expect(
            within(screen.getByRole('list')).getAllByRole('listitem')
        ).toHaveLength(certificates.length)
        for (const certificate of certificates) {
            expect(
                screen.getByRole('heading', {
                    level: 3,
                    name: certificate.name,
                })
            ).toBeInTheDocument()
            expect(screen.getByText(certificate.summary)).toBeInTheDocument()
        }
    })

    it('makes each complete credential one safely opened external link', () => {
        renderCertificates()
        const links = screen.getAllByRole('link')

        expect(links).toHaveLength(certificates.length)
        certificates.forEach((certificate, index) => {
            const link = links[index]
            expect(link).toHaveAccessibleName(
                `${certificate.name} ${certificate.summary}`
            )
            expect(
                within(link).getByText(certificate.summary)
            ).toBeInTheDocument()
            expect(link).toHaveAttribute('href', certificate.urlToCertificate)
            expect(link).toHaveAttribute('target', '_blank')
            expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        })
    })
})
