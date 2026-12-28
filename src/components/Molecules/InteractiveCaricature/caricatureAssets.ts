import characterBase from '/images/caricature-base.webp'
import faceAtlas from '/images/caricature-faces.webp'

export { characterBase, faceAtlas }

export const preloadCaricatureArtwork = () =>
    Promise.all(
        [characterBase, faceAtlas].map((src) => {
            const image = new Image()
            image.fetchPriority = 'high'
            image.src = src
            return image.decode()
        })
    )
