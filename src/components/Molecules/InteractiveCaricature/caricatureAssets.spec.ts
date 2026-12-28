import { afterEach, describe, expect, it, vi } from 'vitest'
import {
    characterBase,
    faceAtlas,
    preloadCaricatureArtwork,
} from './caricatureAssets'

const mockImages = () => {
    const decodes = [
        Promise.withResolvers<void>(),
        Promise.withResolvers<void>(),
    ]
    const images: { src: string; fetchPriority: string }[] = []
    vi.stubGlobal(
        'Image',
        class {
            src = ''
            fetchPriority = ''
            decode: () => Promise<void>

            constructor() {
                const pending = decodes[images.length]
                this.decode = () => pending.promise
                images.push(this)
            }
        }
    )
    return { decodes, images }
}

afterEach(() => vi.unstubAllGlobals())

describe('caricature artwork readiness', () => {
    it('loads both assets in parallel and waits for both decodes', async () => {
        const { decodes, images } = mockImages()
        const ready = preloadCaricatureArtwork()
        const settled = vi.fn()
        void ready.then(settled)

        expect(images.map((image) => image.src)).toEqual([
            characterBase,
            faceAtlas,
        ])
        decodes[0].resolve()
        await Promise.resolve()
        expect(settled).not.toHaveBeenCalled()

        decodes[1].resolve()
        await ready
        expect(settled).toHaveBeenCalledOnce()
    })

    it.each([0, 1])('rejects if asset %i cannot be decoded', async (index) => {
        const { decodes } = mockImages()
        const ready = preloadCaricatureArtwork()
        decodes[index].reject(new Error('Image decoding failed'))

        await expect(ready).rejects.toThrow('Image decoding failed')
    })
})
