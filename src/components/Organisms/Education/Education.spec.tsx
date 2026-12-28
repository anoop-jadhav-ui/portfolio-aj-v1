import { render, screen, within } from '@testing-library/react'
import React from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useProfileDataContext } from '../../../context/ProfileDataContext'
import { initialProfileData } from '../../../helpers/defaultValues'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import Education from './Education'

vi.mock('../../../context/ProfileDataContext')
vi.mock('../../Molecules/SectionWrapper/SectionWrapper', () => ({
    default: (Component: React.ComponentType) => Component,
}))

const education = [
    {
        type: 'Bachelor of Engineering in Computer Science',
        institute: 'Example University',
        place: 'Example City',
        percentage: '80',
    },
    {
        type: 'Higher Secondary Education',
        institute: 'Example School',
        place: '',
        percentage: '85',
    },
]

beforeEach(() => {
    vi.mocked(useProfileDataContext).mockReturnValue({
        profileData: { ...initialProfileData, education },
        leftPaneData: [],
        isLoadingProfile: false,
    })
})

const renderEducation = () =>
    render(
        <TranslationSeed>
            <Education />
        </TranslationSeed>
    )

describe('education', () => {
    it('presents qualifications as headings with the institution and location underneath', () => {
        renderEducation()

        const items = within(screen.getByRole('list')).getAllByRole('listitem')
        expect(items).toHaveLength(education.length)
        education.forEach((qualification, index) => {
            expect(
                within(items[index]).getByRole('heading', {
                    level: 3,
                    name: qualification.type,
                })
            ).toBeInTheDocument()
        })
        expect(
            within(items[0]).getByText('Example University, Example City')
        ).toBeInTheDocument()
    })

    it('does not leave a dangling separator when a location is missing', () => {
        renderEducation()

        expect(
            screen.getByText('Example School', { exact: true })
        ).toBeInTheDocument()
    })
})
