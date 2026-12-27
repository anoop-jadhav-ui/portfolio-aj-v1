import './RecentArticles.css'

import { ArrowRight } from 'lucide-react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { useRecentArticleContext } from '../../../context/RecentArticleContext'
import { hashnodeBlogUrl } from '../../../helpers/hashnodeApi'
import Button from '../../Atoms/Button/Button'
import ArticleCard from '../../Molecules/ArticleCard/ArticleCard'
import { sectionDetails } from '../../Molecules/LeftPane/leftPaneData'
import SectionTitle from '../../Atoms/SectionTitle/SectionTitle'
import SectionWrapper from '../../Molecules/SectionWrapper/SectionWrapper'
import RecentArticlesSkeleton from './RecentArticlesSkeleton'

const visibleArticleCount = 3

function RecentArticles() {
    const { recentArticles, isLoadingArticles } = useRecentArticleContext()
    const { t } = useTranslation()

    if (!isLoadingArticles && recentArticles.length === 0) return <></>

    return (
        <>
            <SectionTitle section={sectionDetails.recentArticles} />
            <div className="subsection" aria-busy={isLoadingArticles}>
                <div className="recent-articles-grid">
                    {isLoadingArticles ? (
                        <RecentArticlesSkeleton count={visibleArticleCount} />
                    ) : (
                        recentArticles
                            .slice(0, visibleArticleCount)
                            .map((article) => (
                                <ArticleCard
                                    key={article.url}
                                    articleDetails={article}
                                />
                            ))
                    )}
                </div>
            </div>
            <div className="view-all-button text-center">
                <a
                    href={hashnodeBlogUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t('button.viewAll')}
                    style={{ display: 'inline-block' }}
                >
                    <Button
                        variant="brand"
                        endIcon={<ArrowRight />}
                        label={t('button.viewAll')}
                        className="mx-auto"
                        tabIndex={-1}
                    />
                </a>
            </div>
        </>
    )
}

export default SectionWrapper(
    RecentArticles,
    sectionDetails.recentArticles.class
)
