import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { downloadCV } from '../../../helpers/downloadCV'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import DownloadCVPage from './DownloadCVPage'

vi.mock('../../../helpers/downloadCV', () => ({
    downloadCV: vi.fn().mockResolvedValue(undefined),
}))
vi.mock('../../Molecules/Header/Header', () => ({
    default: () => null,
}))

describe('résumé download page', () => {
    it('starts a download on entry and allows a retry', async () => {
        render(
            <TranslationSeed>
                <DownloadCVPage />
            </TranslationSeed>
        )

        await waitFor(() => expect(downloadCV).toHaveBeenCalledTimes(1))
        fireEvent.click(screen.getByRole('button', { name: /download cv/i }))
        expect(downloadCV).toHaveBeenCalledTimes(2)
    })
})
