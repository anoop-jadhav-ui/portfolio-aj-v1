import { get } from 'firebase/database'
import { afterEach, describe, expect, it, vi } from 'vitest'
import localProfile from '../data/testData.json'
import fetchProfileData from './fetchProfileData'

vi.mock('./firebaseApp', () => ({ default: {} }))
vi.mock('firebase/database', () => ({
    child: vi.fn(),
    get: vi.fn(),
    getDatabase: vi.fn(),
    ref: vi.fn(),
}))

afterEach(() => {
    vi.restoreAllMocks()
    vi.clearAllMocks()
    vi.unstubAllEnvs()
})

describe('fetchProfileData', () => {
    it('uses the local snapshot without contacting Firebase in development', async () => {
        vi.stubEnv('MODE', 'development')

        await expect(fetchProfileData()).resolves.toEqual(localProfile)
        expect(get).not.toHaveBeenCalled()
    })

    it('uses the Firebase result rather than the local snapshot in production', async () => {
        vi.stubEnv('MODE', 'production')
        const remoteProfile = {
            ...localProfile,
            overview: { ...localProfile.overview, summary: 'Updated remotely' },
        }
        vi.mocked(get).mockResolvedValue({
            exists: () => true,
            val: () => remoteProfile,
        } as Awaited<ReturnType<typeof get>>)

        await expect(fetchProfileData()).resolves.toEqual(remoteProfile)
    })

    it.each(['network failure', 'empty snapshot'])(
        'logs the %s before returning the local fallback',
        async (failure) => {
            vi.stubEnv('MODE', 'production')
            const logError = vi
                .spyOn(console, 'error')
                .mockImplementation(() => undefined)
            if (failure === 'network failure') {
                vi.mocked(get).mockRejectedValue(new Error('Offline'))
            } else {
                vi.mocked(get).mockResolvedValue({
                    exists: () => false,
                } as Awaited<ReturnType<typeof get>>)
            }

            await expect(fetchProfileData()).resolves.toEqual(localProfile)
            expect(logError).toHaveBeenCalledWith(
                'Failed to load Firebase profile; using the local snapshot:',
                expect.any(Error)
            )
        }
    )
})
