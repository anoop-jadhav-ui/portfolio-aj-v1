import { cleanup, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RecentArticle } from '../../../types/profileDataTypes'
import ArticleCard from './ArticleCard'

afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
})

const article: RecentArticle = {
    title: 'A recent post',
    brief: 'A summary',
    url: 'https://blog.example.com/canonical-post',
    coverImage: null,
    publishedAt: '2026-12-01T00:00:00.000Z',
}

describe('ArticleCard', () => {
    it('is a keyboard-operable link to the canonical post with a heading', () => {
        render(<ArticleCard articleDetails={article} />)

        const link = screen.getByRole('link', { name: /A recent post/ })

        expect(link).toHaveAttribute('href', article.url)
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', 'noopener noreferrer')
        expect(
            screen.getByRole('heading', { level: 3, name: article.title })
        ).toBeInTheDocument()
        expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })

    it('treats the cover image as decorative because the link already has a title', () => {
        const { container } = render(
            <ArticleCard
                articleDetails={{
                    ...article,
                    coverImage: { url: 'https://blog.example.com/cover.png' },
                }}
            />
        )

        expect(container.querySelector('img')).toHaveAttribute('alt', '')
    })
})
