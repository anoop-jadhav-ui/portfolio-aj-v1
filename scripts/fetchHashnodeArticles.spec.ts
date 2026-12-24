// @vitest-environment node

import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchArticles, parseArticles } from './fetchHashnodeArticles.mjs'

const item = (day: number, extra = '') => `
    <item>
        <title><![CDATA[Article ${day} & more]]></title>
        <link>https://blog.example.com/article-${day}</link>
        <description><![CDATA[<p>A <strong>useful</strong> article &amp; guide.</p>]]></description>
        <pubDate>2026-12-${String(day).padStart(2, '0')}T12:00:00Z</pubDate>
        ${extra}
    </item>
`
const feed = (items: string) =>
    `<rss version="2.0"><channel>${items}</channel></rss>`

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('parseArticles', () => {
    it('maps RSS metadata, image enclosures, and HTML descriptions to article cards', () => {
        expect(
            parseArticles(
                feed(
                    item(
                        1,
                        '<enclosure type="image/jpeg" url="https://images.example.com/cover.jpg" />'
                    )
                )
            )
        ).toEqual([
            {
                title: 'Article 1 & more',
                brief: 'A useful article & guide.',
                url: 'https://blog.example.com/article-1',
                publishedAt: '2026-12-01T12:00:00.000Z',
                coverImage: { url: 'https://images.example.com/cover.jpg' },
            },
        ])
    })

    it('keeps the six newest posts even when the feed is not ordered', () => {
        const articles = parseArticles(
            feed([1, 8, 3, 5, 2, 7, 4, 6].map((day) => item(day)).join(''))
        )
        expect(articles.map((article) => article.title)).toEqual(
            [8, 7, 6, 5, 4, 3].map((day) => `Article ${day} & more`)
        )
        expect(articles[0].coverImage).toBeNull()
    })

    it('accepts a valid publication with no posts', () => {
        expect(parseArticles(feed(''))).toEqual([])
    })

    it.each([
        '<html><body>Service unavailable</body></html>',
        '<rss><channel>',
        feed(
            item(1)
                .replace('<title>', '<missing>')
                .replace('</title>', '</missing>')
        ),
        feed(item(1).replace('2026-12-01T12:00:00Z', 'not a date')),
        feed(
            item(1).replace(
                'https://blog.example.com/article-1',
                'javascript:alert(1)'
            )
        ),
    ])('rejects invalid feeds or article metadata', (xml) => {
        expect(() => parseArticles(xml)).toThrow()
    })
})

describe('fetchArticles', () => {
    it('fetches the public RSS feed from the configured blog', async () => {
        const fetchMock = vi.fn().mockResolvedValue(new Response(feed(item(1))))
        vi.stubGlobal('fetch', fetchMock)

        const articles = await fetchArticles('https://blog.example.com/')

        expect(String(fetchMock.mock.calls[0][0])).toBe(
            'https://blog.example.com/rss.xml'
        )
        expect(articles[0].url).toBe('https://blog.example.com/article-1')
    })

    it('rejects HTTP failures rather than producing an empty snapshot', async () => {
        vi.stubGlobal(
            'fetch',
            vi
                .fn()
                .mockResolvedValue(new Response('Unavailable', { status: 503 }))
        )
        await expect(fetchArticles('https://blog.example.com')).rejects.toThrow(
            'Hashnode RSS request failed (503).'
        )
    })

    it('propagates network failures', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')))
        await expect(fetchArticles('https://blog.example.com')).rejects.toThrow(
            'Offline'
        )
    })
})
