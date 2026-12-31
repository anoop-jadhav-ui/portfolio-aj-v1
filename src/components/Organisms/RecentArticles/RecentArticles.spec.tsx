import { render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { useRecentArticleContext } from '../../../context/RecentArticleContext'
import TranslationSeed from '../../../testUtils/TranslationSeed'
import RecentArticles from './RecentArticles'

vi.mock('../../../context/RecentArticleContext')
vi.mock('../../Molecules/SectionWrapper/SectionWrapper', () => ({
    default: (Component: React.ComponentType) => Component,
}))

describe('RecentArticles loading', () => {
    it('replaces the loader with articles once the snapshot is ready', () => {
        vi.mocked(useRecentArticleContext).mockReturnValue({
            recentArticles: [],
            isLoadingArticles: true,
        })
        const { rerender } = render(
            <TranslationSeed>
                <RecentArticles />
            </TranslationSeed>
        )

        expect(screen.getByRole('status')).toHaveClass('loader-panel')
        expect(
            screen.getByRole('status').querySelector('.loader-logo svg')
        ).toBeInTheDocument()

        vi.mocked(useRecentArticleContext).mockReturnValue({
            recentArticles: [
                {
                    title: 'A recent post',
                    brief: 'A summary',
                    url: 'https://blog.example.com/post',
                    coverImage: null,
                    publishedAt: '2026-12-01',
                },
            ],
            isLoadingArticles: false,
        })
        rerender(
            <TranslationSeed>
                <RecentArticles />
            </TranslationSeed>
        )

        expect(screen.queryByRole('status')).not.toBeInTheDocument()
        expect(
            screen.getByRole('heading', { name: 'A recent post' })
        ).toBeInTheDocument()
    })
})
