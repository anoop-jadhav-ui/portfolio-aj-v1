import {
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { downloadCV } from '../../../helpers/downloadCV'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import DownloadCVPage from './DownloadCVPage'

vi.mock('../../../helpers/downloadCV', () => ({ downloadCV: vi.fn() }))
vi.mock('../../Molecules/Header/Header', () => ({ default: () => null }))

afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    vi.clearAllMocks()
})

describe('CV download page', () => {
    it('retains the automatic download and allows downloading again', async () => {
        vi.mocked(downloadCV).mockResolvedValue(undefined)
        render(
            <TranslationSeed>
                <DownloadCVPage />
            </TranslationSeed>
        )
        const button = screen.getByRole('button', { name: 'Download CV' })
        await waitFor(() => expect(button).toBeEnabled())
        expect(downloadCV).toHaveBeenCalledTimes(1)

        fireEvent.click(button)

        await waitFor(() => expect(downloadCV).toHaveBeenCalledTimes(2))
        expect(screen.queryByRole('alert')).toBeNull()
    })

    it('shows a failed download and clears the error on a successful retry', async () => {
        const error = new Error('Download unavailable')
        vi.mocked(downloadCV)
            .mockRejectedValueOnce(error)
            .mockResolvedValueOnce(undefined)
        const log = vi
            .spyOn(console, 'error')
            .mockImplementation(() => undefined)
        render(
            <TranslationSeed>
                <DownloadCVPage />
            </TranslationSeed>
        )

        expect(await screen.findByRole('alert')).toHaveTextContent(
            "The CV couldn't be downloaded. Please try again."
        )
        expect(log).toHaveBeenCalledWith('Error downloading CV:', error)

        fireEvent.click(screen.getByRole('button', { name: 'Download CV' }))

        await waitFor(() => expect(screen.queryByRole('alert')).toBeNull())
        expect(downloadCV).toHaveBeenCalledTimes(2)
    })
})
