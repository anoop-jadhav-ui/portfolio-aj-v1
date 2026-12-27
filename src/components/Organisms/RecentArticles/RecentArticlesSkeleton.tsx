import React from 'react'
import './RecentArticlesSkeleton.css'

const RecentArticlesSkeleton = ({ count }: { count: number }) =>
    Array.from({ length: count }, (_, index) => (
        <div
            className="article-card article-skeleton"
            aria-hidden="true"
            key={index}
        >
            <div className="image-container" />
            <div className="article-content">
                <div>
                    <div className="date" />
                    <div className="title" />
                    <div className="brief" />
                </div>
                <div className="explore-button" />
            </div>
        </div>
    ))

export default RecentArticlesSkeleton
