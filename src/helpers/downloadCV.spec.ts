import { afterEach, describe, expect, it, vi } from 'vitest'
import { downloadCV, getCVUrl } from './downloadCV'
import { downloadFile } from './downloadFile'

vi.mock('./downloadFile')

afterEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
})

describe('résumé download', () => {
    it('uses the build base path for the bundled résumé', async () => {
        vi.stubEnv('BASE_URL', '/portfolio/')

        expect(await getCVUrl()).toBe(
            '/portfolio/resume/Resume-AnoopJadhav.pdf'
        )
    })

    it('downloads the bundled file with the existing download name', async () => {
        await downloadCV()

        expect(downloadFile).toHaveBeenCalledWith(
            '/resume/Resume-AnoopJadhav.pdf',
            'ResumeAnoopJadhav.pdf'
        )
    })
})
