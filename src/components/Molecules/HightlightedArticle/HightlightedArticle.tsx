import React from 'react'
import { RecentArticle } from '../../../types/profileDataTypes'
import './HightlightedArticle.css'

interface ArticleCardProps {
    articleDetails: RecentArticle
}
const HightlightedArticle = ({ articleDetails }: ArticleCardProps) => {
    const redirectToBlogPage = () => {
        window.open(articleDetails.url, '_blank', 'noopener,noreferrer')
    }
    return (
        <div
            className="highlighted-articlecard"
            onClick={redirectToBlogPage}
            tabIndex={0}
        >
            <div className="article-image">
                {articleDetails.coverImage && (
                    <img
                        src={articleDetails.coverImage?.url}
                        width="100%"
                        alt={articleDetails.title}
                    />
                )}
            </div>
            <div className="content">
                <div>
                    <div className="h3 bold title">{articleDetails.title}</div>
                    <div className="description">{articleDetails.brief}</div>
                </div>
                <div className="date">
                    {new Date(articleDetails.publishedAt).toDateString()}
                </div>
            </div>
        </div>
    )
}

export default HightlightedArticle
