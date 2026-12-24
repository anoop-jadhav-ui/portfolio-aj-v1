import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RecentArticle } from '../../../types/profileDataTypes'
import HightlightedArticle from '../HightlightedArticle/HightlightedArticle'
import ArticleCard from './ArticleCard'

afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
})

describe.each([
    ['ArticleCard', ArticleCard],
    ['HightlightedArticle', HightlightedArticle],
] as const)('%s', (_name, Component) => {
    it('opens the canonical feed URL and handles a post without a cover image', () => {
        const article: RecentArticle = {
            title: 'A recent post',
            brief: 'A summary',
            url: 'https://blog.example.com/canonical-post',
            coverImage: null,
            publishedAt: '2026-12-01T00:00:00.000Z',
        }
        const open = vi.spyOn(window, 'open').mockImplementation(() => null)
        render(<Component articleDetails={article} />)

        fireEvent.click(screen.getByText(article.title))

        expect(open).toHaveBeenCalledWith(
            article.url,
            '_blank',
            'noopener,noreferrer'
        )
        expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })
})
