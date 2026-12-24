import { ArrowRight } from 'lucide-react'
import React from 'react'
import { RecentArticle } from '../../../types/profileDataTypes'
import './ArticleCard.css'

interface ArticleCardProps {
    articleDetails: RecentArticle
}
const ArticleCard = ({ articleDetails }: ArticleCardProps) => {
    const redirectToBlogPage = () => {
        window.open(articleDetails.url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="article-card" onClick={redirectToBlogPage} tabIndex={0}>
            <div className="image-container">
                {articleDetails.coverImage && (
                    <img
                        src={articleDetails.coverImage?.url}
                        width="100%"
                        height="auto"
                        alt={articleDetails.title}
                    />
                )}
            </div>
            <div className="article-content">
                <div>
                    <div className="date">
                        {new Date(articleDetails.publishedAt).toDateString()}
                    </div>
                    <div className="bold title">{articleDetails.title}</div>
                    <div className="brief">{articleDetails.brief}</div>
                </div>
                <div className="primary-color explore-button">
                    Explore <ArrowRight size="0.8125rem" />
                </div>
            </div>
        </div>
    )
}

export default ArticleCard
