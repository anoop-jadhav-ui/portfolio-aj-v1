import { afterEach, describe, expect, it, vi } from 'vitest'
import { getRecentArticles } from './hashnodeApi'

afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
})

describe('getRecentArticles', () => {
    it('loads the generated snapshot using the configured Vite base path', async () => {
        vi.stubEnv('BASE_URL', '/portfolio/')
        const articles = [
            {
                title: 'A post',
                brief: 'A summary',
                url: 'https://blog.example.com/a-post',
                coverImage: null,
                publishedAt: '2026-12-01T00:00:00.000Z',
            },
        ]
        const fetchMock = vi
            .fn()
            .mockResolvedValue(new Response(JSON.stringify(articles)))
        vi.stubGlobal('fetch', fetchMock)

        await expect(getRecentArticles()).resolves.toEqual(articles)
        expect(fetchMock).toHaveBeenCalledWith('/portfolio/articles.json')
    })

    it('reports a missing snapshot', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue(new Response(null, { status: 404 }))
        )
        await expect(getRecentArticles()).rejects.toThrow(
            'Article snapshot request failed (404).'
        )
    })

    it('rejects an invalid snapshot instead of treating it as articles', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}')))
        await expect(getRecentArticles()).rejects.toThrow(
            'The article snapshot must contain an array of articles.'
        )
    })
})
