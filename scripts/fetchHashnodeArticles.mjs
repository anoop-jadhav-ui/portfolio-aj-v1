import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'
import { loadEnv } from 'vite'

function httpUrl(value) {
    const url = new URL(value)
    if (!['http:', 'https:'].includes(url.protocol)) {
        throw new Error(`Unsupported article URL protocol: ${url.protocol}`)
    }
    return url
}

export function parseArticles(xml) {
    const dom = new JSDOM(xml, { contentType: 'text/xml' })
    try {
        const document = dom.window.document
        const channel = document.querySelector('rss > channel')
        if (!channel) {
            throw new Error('Hashnode response is not an RSS feed.')
        }

        return [...channel.querySelectorAll('item')]
            .map((item) => {
                const title = item.querySelector('title')?.textContent?.trim()
                const link = item.querySelector('link')?.textContent?.trim()
                const date = item.querySelector('pubDate')?.textContent
                const publishedAt = new Date(date ?? '')
                if (!title || !link || Number.isNaN(publishedAt.getTime())) {
                    throw new Error(
                        'Hashnode RSS article is missing a title, link, or valid publication date.'
                    )
                }

                const description =
                    item.querySelector('description')?.textContent ?? ''
                const enclosure = item.querySelector('enclosure')
                const imageUrl = enclosure
                    ?.getAttribute('type')
                    ?.startsWith('image/')
                    ? enclosure.getAttribute('url')
                    : null

                return {
                    title,
                    brief: JSDOM.fragment(description)
                        .textContent.replace(/\s+/g, ' ')
                        .trim(),
                    url: httpUrl(link).href,
                    coverImage: imageUrl
                        ? { url: httpUrl(imageUrl).href }
                        : null,
                    publishedAt: publishedAt.toISOString(),
                }
            })
            .sort(
                (first, second) =>
                    Date.parse(second.publishedAt) -
                    Date.parse(first.publishedAt)
            )
            .slice(0, 6)
    } finally {
        dom.window.close()
    }
}

export async function fetchArticles(blogUrl) {
    const feedUrl = new URL('/rss.xml', httpUrl(blogUrl))
    const response = await fetch(feedUrl, {
        signal: AbortSignal.timeout(15000),
    })
    if (!response.ok) {
        throw new Error(`Hashnode RSS request failed (${response.status}).`)
    }
    return parseArticles(await response.text())
}

async function writeArticles(mode) {
    const root = fileURLToPath(new URL('../', import.meta.url))
    const env = loadEnv(mode, root, 'VITE_')
    const articles = await fetchArticles(
        env.VITE_HASHNODE_BLOG_URL || 'https://blog.anoopjadhav.in'
    )
    const publicDirectory = resolve(root, 'public')
    await mkdir(publicDirectory, { recursive: true })
    await writeFile(
        resolve(publicDirectory, 'articles.json'),
        `${JSON.stringify(articles, null, 4)}\n`
    )
    console.log(
        `Saved ${articles.length} Hashnode articles to public/articles.json.`
    )
}

if (
    process.argv[1] &&
    import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
    try {
        await writeArticles(process.argv[2] ?? 'production')
    } catch (error) {
        console.error('Unable to refresh the Hashnode article snapshot:', error)
        process.exitCode = 1
    }
}
