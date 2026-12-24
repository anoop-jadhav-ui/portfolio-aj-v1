import { ArrowRight } from 'lucide-react'
import React from 'react'
import { RecentArticle } from '../../../types/profileDataTypes'
import './ArticleCard.css'

interface ArticleCardProps {
    articleDetails: RecentArticle
}
const ArticleCard = ({ articleDetails }: ArticleCardProps) => {
    return (
        <a
            className="article-card"
            href={articleDetails.url}
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="image-container">
                {articleDetails.coverImage && (
                    <img
                        src={articleDetails.coverImage?.url}
                        width="100%"
                        height="auto"
                        alt=""
                    />
                )}
            </div>
            <div className="article-content">
                <div>
                    <div className="date">
                        {new Date(articleDetails.publishedAt).toDateString()}
                    </div>
                    <h3 className="bold title">{articleDetails.title}</h3>
                    <div className="brief">{articleDetails.brief}</div>
                </div>
                <div className="primary-color explore-button">
                    Explore <ArrowRight size="0.8125rem" aria-hidden="true" />
                </div>
            </div>
        </a>
    )
}

export default ArticleCard
