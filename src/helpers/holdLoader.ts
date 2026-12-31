// The loader's logo animation takes 2.6s; the rest lets the finished logo settle.
export const MIN_LOADER_MS = 3000

const holdLoader = () =>
    new Promise<void>((resolve) => setTimeout(resolve, MIN_LOADER_MS))

export default holdLoader
